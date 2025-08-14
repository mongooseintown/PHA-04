//Problem-01
function totalFine( fare )
{
    if (typeof fare !== 'number' || fare <= 0)
    {
        return "Invalid";
    }
    return fare + (fare*(20/100)) + 30;
}

//Problem-02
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

//Problem-03
function  bestTeam( player1, player2 )
{
    if (typeof player1 !== "object" || typeof player2 !== "object" || player1===null || player2===null)
    {
        return "Invalid";
    }
    let team1 = player1.foul+player1.cardY+player1.cardR;
    let team2 = player2.foul+player2.cardY+player2.cardR;
    if (team1<team2)
    {
        return player1.name;
    }
    else if (team1>team2)
    {
        return player2.name;
    }
    else
    {
        return "Tie";
    }
}

//Problem-04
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

//Problem-05
function  resultReport( marks )
{
    if (!(marks instanceof Array))
    {
        return "Invalid";
    }
    else
    {
        let totalSubject = marks.length;
        let finalScore = 0;
        let passSubNum = 0;
        let failSubNum = 0;
        for (let i=0;i<totalSubject;i++)
        {
            if (typeof marks[i] !== "number")
            {
                return "Invalid";
            }
            finalScore += marks[i];
            if (marks[i]>=40)
            {
                passSubNum++;
            }
            else
            {
                failSubNum++;
            }
        }
        let rounded = Math.round(finalScore / totalSubject);
        if (totalSubject===0)
        {
            finalScore = 0;
        }
        else
        {
            finalScore = rounded;
        }
        const result = {finalScore: finalScore, pass: passSubNum, fail: failSubNum};
        return result;
    }
}