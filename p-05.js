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
        finalScore = totalSubject === 0 ? 0 : Math.round(finalScore / totalSubject);
        const result = {finalScore: finalScore, pass: passSubNum, fail: failSubNum};
        return result;
    }
}