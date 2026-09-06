import type { FinanceState, Transaction } from '../types/finance';
export type PlanKind = 'budgets' | 'goals' | 'accounts' | 'bills';
export const roundMoney=(value:number)=>Math.round((value+Number.EPSILON)*100)/100;
export function amount(value:unknown,allowNegative=false){const n=Number(value);if(value===''||!Number.isFinite(n)||Math.abs(n)>1e12||(!allowNegative&&n<=0))throw new Error('Enter a valid amount greater than zero.');if(!allowNegative&&roundMoney(n)<=0)throw new Error("Use at least 0.01.");return roundMoney(n);}
export function recordTransaction(state:FinanceState,transaction:Omit<Transaction,'id'>,id:string):FinanceState{
 const value=amount(transaction.amount);if(!transaction.title.trim()||!state.accounts.some(a=>a.name===transaction.account))throw new Error('Choose a title and an existing account.');
 return {...state,transactions:[{...transaction,amount:value,id},...state.transactions],accounts:state.accounts.map(a=>a.name===transaction.account?{...a,balance:roundMoney(a.balance+(transaction.type==='income'?value:-value))}:a)};
}
export function removeTransaction(state:FinanceState,id:string):FinanceState{const item=state.transactions.find(t=>t.id===id);if(!item)return state;return {...state,transactions:state.transactions.filter(t=>t.id!==id),bills:state.bills.map(b=>id===`bill-${b.id}-${b.paidMonth}`?{...b,paidMonth:undefined}:b),accounts:state.accounts.map(a=>a.name===item.account?{...a,balance:roundMoney(a.balance-(item.type==='income'?item.amount:-item.amount))}:a)};}
export function savePlan(state:FinanceState,kind:PlanKind,fields:Record<string,string>,id:string):FinanceState{
 const label=(fields.name||fields.category||'').trim();if(!label)throw new Error('Enter a name or category.');
 const existing=state[kind].find(row=>row.id===id),shared={id,color:'#173F32',icon:'wallet-outline',...existing};
 const replace=<T extends {id:string}>(items:T[],item:T)=>items.some(row=>row.id===id)?items.map(row=>row.id===id?item:row):[...items,item];
 if(kind==='budgets'){if(state.budgets.some(b=>b.id!==id&&b.category.toLowerCase()===label.toLowerCase()))throw new Error('This category already has a budget.');return {...state,budgets:replace(state.budgets,{...shared,category:label,limit:amount(fields.limit)})};}
 if(kind==='goals'){const target=amount(fields.target),saved=amount(fields.saved||'0',true);if(saved<0||saved>target)throw new Error('Saved amount must be between zero and the target.');return {...state,goals:replace(state.goals,{...shared,name:label,target,saved,deadline:fields.deadline||'No deadline'})};}
 if(kind==='accounts'){if(state.accounts.some(a=>a.id!==id&&a.name.toLowerCase()===label.toLowerCase()))throw new Error('An account already uses this name.');const old=state.accounts.find(a=>a.id===id);return {...state,accounts:replace(state.accounts,{...shared,name:label,type:fields.type||'Manual',balance:amount(fields.balance||'0',true)}),transactions:old?state.transactions.map(t=>t.account===old.name?{...t,account:label}:t):state.transactions};}
 const day=Number(fields.dueDay);if(!Number.isInteger(day)||day<1||day>31)throw new Error('The due day must be between 1 and 31.');return {...state,bills:replace(state.bills,{...shared,name:label,amount:amount(fields.amount),dueDay:day,category:fields.category||'Bills'})};
}
export function removePlan(state:FinanceState,kind:PlanKind,id:string):FinanceState{
 if(kind==='accounts'){const account=state.accounts.find(a=>a.id===id);if(state.accounts.length<=1)throw new Error('Keep at least one account.');if(state.transactions.some(t=>t.account===account?.name))throw new Error('This account has transactions. Remove those records before deleting it.');}
 return {...state,[kind]:state[kind].filter(row=>row.id!==id)};
}
export function contribute(state:FinanceState,id:string,value:number):FinanceState{const n=amount(value),goal=state.goals.find(g=>g.id===id);if(!goal)throw new Error('Goal not found.');if(n>roundMoney(goal.target-goal.saved))throw new Error('Contribution exceeds the remaining target.');return {...state,goals:state.goals.map(g=>g.id===id?{...g,saved:roundMoney(g.saved+n)}:g)};}
export function payBill(state:FinanceState,id:string,account:string,now=new Date()):FinanceState{
 const bill=state.bills.find(b=>b.id===id),month=`${now.getFullYear()}-${now.getMonth()+1}`;if(!bill)throw new Error('Bill not found.');if(bill.paidMonth===month)throw new Error('Already recorded this month.');
 const next=recordTransaction(state,{title:bill.name,category:bill.category,amount:bill.amount,type:'expense',date:now.toISOString(),account,note:`Recurring bill ${bill.id}`},`bill-${id}-${month}`);
 return {...next,bills:next.bills.map(b=>b.id===id?{...b,paidMonth:month}:b)};
}
export function csvCell(value:unknown){const text=String(value??''),safe=/^[\s]*[=+@-]/.test(text)?`'${text}`:text;return `"${safe.replace(/"/g,'""')}"`;}
