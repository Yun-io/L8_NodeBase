module.exports = async function fetchData(url) 
{
    let result = { data: [], isLoading: true, error: null };
    try 
    {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Ошибка сети');
        result.data = await response.json();
        result.isLoading = false;
        return result;
    } catch (e) 
    {
        result.isLoading = false;
        result.error = e.message;
        return result;
    }
};