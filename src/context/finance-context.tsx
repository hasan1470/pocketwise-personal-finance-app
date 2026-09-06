import AsyncStorage from '@react-native-async-storage/async-storage';
import {createContext,PropsWithChildren,useContext,useEffect,useMemo,useRef,useState} from 'react';
import {seedState} from '@/data/seed';
import type {CurrencyCode,FinanceState,Transaction} from '@/types/finance';
import {recordTransaction,removeTransaction,savePlan,removePlan,contribute,payBill,type PlanKind} from '@/lib/finance-actions';
const STORAGE_KEY='@pocketwise:finance-state:v1';
type Value=FinanceState&{hydrated:boolean;storageError:string;addTransaction:(t:Omit<Transaction,'id'>)=>void;deleteTransaction:(id:string)=>void;contributeToGoal:(id:string,amount:number)=>void;setCurrency:(c:CurrencyCode)=>void;resetDemoData:()=>void;formatMoney:(n:number,compact?:boolean)=>string;savePlan:(kind:PlanKind,fields:Record<string,string>,id?:string)=>void;removePlan:(kind:PlanKind,id:string)=>void;payBill:(id:string,account:string)=>void;exportData:()=>string};
const FinanceContext=createContext<Value|null>(null);
export function FinanceProvider({children}:PropsWithChildren){
 const [state,setState]=useState<FinanceState>(seedState),[hydrated,setHydrated]=useState(false),[storageError,setStorageError]=useState(''),ref=useRef(state),writes=useRef(Promise.resolve()),readable=useRef(true);
 useEffect(()=>{AsyncStorage.getItem(STORAGE_KEY).then(stored=>{if(!stored)return;const parsed=JSON.parse(stored);if(!['transactions','accounts','budgets','goals','bills'].every(k=>Array.isArray(parsed[k]))||!['BDT','USD','EUR','GBP'].includes(parsed.currency))throw new Error('Invalid stored workspace');ref.current=parsed;setState(parsed);}).catch(()=>{readable.current=false;setStorageError('Saved data could not be loaded. It is preserved; reset only if you want to replace it.');}).finally(()=>setHydrated(true));},[]);
 useEffect(()=>{if(!hydrated||!readable.current)return;const data=JSON.stringify(state);writes.current=writes.current.then(()=>AsyncStorage.setItem(STORAGE_KEY,data)).catch(()=>setStorageError('Storage is unavailable or full. Export your data before closing.'));},[state,hydrated]);
 const value=useMemo<Value>(()=>{
  const apply=(update:(current:FinanceState)=>FinanceState)=>{const next=update(ref.current);ref.current=next;setState(next);};
  return {...state,hydrated,storageError,
   addTransaction:t=>apply(current=>recordTransaction(current,t,`${Date.now()}-${Math.random().toString(16).slice(2)}`)),
   deleteTransaction:id=>apply(current=>removeTransaction(current,id)),
   contributeToGoal:(id,n)=>apply(current=>contribute(current,id,n)),
   savePlan:(kind,fields,id)=>apply(current=>savePlan(current,kind,fields,id||`${kind}-${Date.now()}`)),
   removePlan:(kind,id)=>apply(current=>removePlan(current,kind,id)),
   payBill:(id,account)=>apply(current=>payBill(current,id,account)),
   exportData:()=>JSON.stringify(ref.current,null,2),
   setCurrency:currency=>apply(current=>({...current,currency})),
   resetDemoData:()=>{readable.current=true;setStorageError('');apply(()=>JSON.parse(JSON.stringify(seedState)));},
   formatMoney:(n,compact=false)=>new Intl.NumberFormat({BDT:'en-BD',USD:'en-US',EUR:'de-DE',GBP:'en-GB'}[state.currency],{style:'currency',currency:state.currency,notation:compact?'compact':'standard',minimumFractionDigits:compact?0:2,maximumFractionDigits:compact?1:2}).format(n)
  };
 },[state,hydrated,storageError]);
 return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}
export function useFinance(){const value=useContext(FinanceContext);if(!value)throw new Error('useFinance must be used inside FinanceProvider');return value;}
