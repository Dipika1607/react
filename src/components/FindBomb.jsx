import React, { useMemo, useState } from 'react'

export const FindBomb = () => {

    var gridSize =5;
    var totalSize = gridSize*gridSize;

        const [clickedTiles,setclickedTiles]=useState([]);
        const[isGameOver,setisGameOver]=useState(false);
        const[message,setmessage]=useState("Find Bomb");


        const bombPosition = useMemo(()=>{
            return Math.floor(Math.random()*totalSize);
        },[isGameOver]);

        console.log(bombPosition)


    const clickHandler=(index)=>{
        console.log("Clicked tile",clickedTiles);
        setclickedTiles([...clickedTiles,index]);

        if(bombPosition==index)
        {
            setisGameOver(true);
            setmessage("Game Over...");
            //reset
    //  const resetGame =()=>{
    //     setclickedTiles([]);
    //     setisGameOver(false);
    //     setmessage("FIND BOMB");
    //     bombPosition(Math.floor(Math.random()*totalSize))
    // }
        }
        console.log(clickedTiles);
    }

    const resetGame =()=>{
        setclickedTiles([]);
        setisGameOver(false);
        setmessage("FIND BOMB");
        bombPosition(Math.floor(Math.random()*totalSize))
    }


  return (

<div style={{textAlign:'center'}}>
    <h1>{message}</h1>
    <div style={{
        display:"grid",
        gridTemplateColumns:`repeat(${gridSize},50px)`,
        gap:"10px",
        // backgroundColor:'green',
        justifyContent:"center",
    }}>

               {  Array.from({length:totalSize}).map((tile,index)=>{
                        return (
                            <div onClick={()=>clickHandler(index)}
                                style={{
                                    width:"50px",
                                    height:"50px",
                                    display:"flex",
                                    alignItems:"center",
                                    justifyContent:"center",
                                    border:"1px solid black",
                                    backgroundColor:clickedTiles.includes(index)?"gray":"white",
                                    cursor:"pointer",
                                }} >
                                {
                                    isGameOver && index == bombPosition?"💣":index
                                }
                                {/* <button onClick={resetGame}>reset</button> */}
                            </div>
                            
                        );
                    })};
                                                    <button onClick={resetGame}>reset</button>

                        </div>
                {
                    isGameOver && <h1>SCORE = {clickedTiles.length-1}</h1>
                }
</div>
  )
}
