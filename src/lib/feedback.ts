import {Alert,Platform} from 'react-native';
export function notify(message:string){if(Platform.OS==='web')window.alert(message);else Alert.alert('PocketWise',message);}
export function confirmAction(message:string,action:()=>void){if(Platform.OS==='web'){if(window.confirm(message))action();}else Alert.alert('Confirm',message,[{text:'Cancel',style:'cancel'},{text:'Confirm',style:'destructive',onPress:action}]);}
