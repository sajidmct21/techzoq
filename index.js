const calculation = (x,y,op)=>{
    if(op==='+'){
        return x+y
    }else if(op==='-'){
        return x-y
    }else if(op==='*'){
        return x*y
    }else if(op==='/'){
        return x/y
    }else{
        return 'Invalid operator'
    }
}
const result = calculation(1,2,'+')
console.log(result)
const result2 = calculation(1,2,'-')
console.log(result2)
const result3 = calculation(1,2,'*')
console.log(result3)
const result4 = calculation(1,2,'/')
console.log(result4)