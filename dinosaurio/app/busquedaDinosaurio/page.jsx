"use client"
import Axios from "axios"
import { useEffect, useState } from "react"

export default function App1(){
    const[num, setNum] = useState(0);
    const[dino, setDino]=useState([]);
    const[existe, setExiste]=useState(false);

    const[listaDino, setListaDino]=useState([]);

    const buscarDinosaurio = async(num) =>{
        const res = await Axios.get(`http://localhost:3001/dinosaurio/${num}`);
        setDino(res.data);
        setExiste(true);
    }

    const listarDinosaurios = async() =>{
        const res = await Axios.get("http://localhost:3001/dinosaurio");
        setListaDino(res.data)
    }

    useEffect(()=>{
        const a = async()=>{
            await listarDinosaurios();
        }
        a();
    }, []);

    return(
        <div>
            <div className="container p-2">
                <div className="row">
                    <h4 className="fw-bold">CONTROL DE DINOSAURIO 🦖</h4>
                    <div className="col-12 col-md-3 col-xl-3">
                        <div className="form-group">
                            <label className="form-label">Ingresa un número para buscar un dinosaurio:</label>
                            <input className="form-control" value={num} onChange={(e)=>setNum(e.target.value)} type="number"></input>
                        </div>
                        <button className="btn btn-danger mt-2" onClick={()=>buscarDinosaurio(num)}>Buscar</button>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12 col-md-4 col-xl-4">
                        {dino.length > 0 ? (
                            <div>
                                {dino.map((d, index)=>(
                                    <div key={index}>
                                        <p className="mt-2 fw-bold">{d.nom_dinosaurio}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            existe && (
                                <p className="text-danger mt-2">No existe ese dinosaurio en la lista</p>
                            )
                        )}
                    </div>
                </div>
                <hr></hr>
                <div className="row">
                    <div className="d-flex justify-content-center">
                        <div className="col-12 col-md-4 col-xl-4">
                        <table className="table table-striped">
                            <thead className="table-dark">
                                <tr>
                                    <th>Número</th>
                                    <th>Dinosaurio</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listaDino.map((di, index)=>(
                                    <tr key={index}>
                                        <td>{di.nro}</td>
                                        <td>{di.nom_dinosaurio}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    )
}