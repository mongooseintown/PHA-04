function  bestTeam( player1, player2 )
{
    let team1 = player1.foul+player1.cardY+player1.cardR;
    let team2 = player2.foul+player2.cardY+player2.cardR;
    if (typeof player1 !== "object" || typeof player2 !== "object" || player1===null || player2===null)
    {
        return "invalid";
    }
    else if (team1<team2)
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