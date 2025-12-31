module.exports = function sortStrings(arr)
 {
    return arr.sort((a, b) => 
    {
        const strA = a.replace(/\s/g, '').toLowerCase();
        const strB = b.replace(/\s/g, '').toLowerCase();

        if (strA < strB) return -1;
        else if (strA > strB) return 1;
        
        return 0;
    });
};