function  onlyCharacter( str )
{
    if (typeof str !== 'string' || str.length === 0)
    {
        return "Invalid";
    }
    else
    {
        let result = "";
        for (let i=0;i<str.length;i++)
        {
            if (str[i]!==" ")
            {
                result+=str[i];
            }
        }
        return result.toUpperCase();
    }
}
