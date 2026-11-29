/* SugarCube 2 Diff (BSD-2-Clause). Extracted from SugarCube 2.36.1 for save history delta encode/decode. */
export function clone(v) {
	if (v === null || typeof v !== "object") return v;
	if (typeof structuredClone === "function") {
		try { return structuredClone(v); } catch (e) { /* fall through */ }
	}
	return JSON.parse(JSON.stringify(v));
}
if (typeof globalThis !== "undefined") globalThis.clone = clone;

function enumFrom(O) {
	const pEnum = Object.create(null);
	if (Array.isArray(O)) O.forEach((val, i) => { pEnum[String(val)] = i; });
	else Object.assign(pEnum, O);
	return Object.freeze(pEnum);
}
var Diff=(()=>{const Op=enumFrom({Delete:0,SpliceArray:1,Copy:2,CopyDate:3});function isNumeric(O){let num;switch(typeof O){case"number":num=O;break;case"string":num=Number(O);break;default:return!1}return!Number.isNaN(num)&&Number.isFinite(num)}return Object.preventExtensions(Object.create(null,{Op:{value:Op},diff:{value:function diff(a,b){const toString=Object.prototype.toString,aIsArray=a instanceof Array,delta=Object.create(null),keys=[...Object.keys(a),...Object.keys(b)].sort().filter(((val,i,arr)=>0===i||arr[i-1]!==val));let aOpKey;const isAOpKey=key=>key===aOpKey;for(let i=0,klen=keys.length;i<klen;++i){const key=keys[i],aVal=a[key],bVal=b[key];if(Object.hasOwn(a,key))if(Object.hasOwn(b,key)){if(aVal===bVal)continue;if(typeof aVal==typeof bVal)if("function"==typeof aVal)aVal.toString()!==bVal.toString()&&(delta[key]=[Op.Copy,bVal]);else if("object"!=typeof aVal||null===aVal)delta[key]=[Op.Copy,bVal];else{const aValType=toString.call(aVal);if(aValType===toString.call(bVal))if(aVal instanceof Date)aVal.getTime()!==bVal.getTime()&&(delta[key]=[Op.Copy,clone(bVal)]);else if(aVal instanceof Map)delta[key]=[Op.Copy,clone(bVal)];else if(aVal instanceof RegExp)aVal.toString()!==bVal.toString()&&(delta[key]=[Op.Copy,clone(bVal)]);else if(aVal instanceof Set)delta[key]=[Op.Copy,clone(bVal)];else if(aVal instanceof Array||"[object Object]"===aValType){const subDelta=diff(aVal,bVal);null!==subDelta&&(delta[key]=subDelta)}else delta[key]=[Op.Copy,clone(bVal)];else delta[key]=[Op.Copy,clone(bVal)]}else delta[key]=[Op.Copy,"object"!=typeof bVal||null===bVal?bVal:clone(bVal)]}else if(aIsArray&&isNumeric(key)){const index=Number(key);if(!aOpKey){aOpKey="";do{aOpKey+="~"}while(keys.some(isAOpKey));delta[aOpKey]=[Op.SpliceArray,index,index]}index<delta[aOpKey][1]&&(delta[aOpKey][1]=index),index>delta[aOpKey][2]&&(delta[aOpKey][2]=index)}else delta[key]=Op.Delete;else delta[key]=[Op.Copy,"object"!=typeof bVal||null===bVal?bVal:clone(bVal)]}return Object.keys(delta).length>0?delta:null}},patch:{value:function patch(orig,delta){const keys=delta?Object.keys(delta):[],patched=clone(orig);for(let i=0,klen=keys.length;i<klen;++i){const key=keys[i],value=delta[key];if(value===Op.Delete)delete patched[key];else if(value instanceof Array)switch(value[0]){case Op.SpliceArray:patched.splice(value[1],value[2]-value[1]+1);break;case Op.Copy:patched[key]=clone(value[1]);break;case Op.CopyDate:patched[key]=new Date(value[1])}else patched[key]=patch(patched[key],value)}return patched}}}))})();
export { Diff };
if (typeof globalThis !== "undefined") globalThis.Diff = Diff;
