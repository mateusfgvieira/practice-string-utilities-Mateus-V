function capitalize(str){
    try{
        if(!str){
            throw new Error('Error. Cannot capitalize invalid string.');
        }
        return str.toUpperCase();
    }
    catch(err){
        console.error(err.message);
    }
}

function reverse(str){
    try{
        if(!str){
            throw new Error('Error. Cannot reverse invalid string.');
        }
        return str.split('').reverse().join('');
    }
    catch(err){
        console.error(err.message);
    }
}

function contains(str, substr){
    try{
        if(!str || !substr){
            throw new Error('Error. Parameters must be valid strings.');
        }
        return str.includes(substr);
    }
    catch(err){
        console.error(err.message);
    }
}

module.exports = {
    capitalize,
    reverse,
    contains
}