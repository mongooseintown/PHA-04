function  isSame(arr1 , arr2 )
{
    if (!(arr1 instanceof Array) || !(arr2 instanceof Array))
    {
        return "Invalid";
    }
    else
    {
        if (arr1.length !== arr2.length)
        {
            return false;
        }
        else
        {
            let flag = true;
            for (let i=0;i<arr1.length;i++)
            {
                if (arr1[i] !== arr2[i])
                {
                    flag = false;
                    break;
                }
            }
            if (flag === true)
            {
                return true;
            }
            else
            {
                return false;
            }
        }
    }
}