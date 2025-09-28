import {Box} from "@mui/material";
import Button from '@mui/material/Button';
import '../index.css';

export default function Navbar() {
    return (
        <Box sx={{padding:'20px 50px', backgroundColor:'#ffffff26',zIndex:'50!important',position:'relative',borderBottom:'0.5px solid #ffffff6e'}}>
            <Box  sx={{display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'center', width: '100%', '& button': { m: 1 }, margin:'0px', padding:'0px'}}>
            <div className="logo_2bn"><h2 style={{fontSize:'16px'}}>2BN international</h2></div>
            <div className="menu">
                    <ul>
                        <li>Accueil</li>
                        <li>A propos</li>
                        <li>Nos missions</li>
                        <li>Nos process</li>
                    </ul>
                </div>
                <div style={{display:'flex', flexDirection:'row', gap:'10px'}}>
                    <Button variant="contained" size="small" sx={{fontSize:'9px', padding:'6px 13px 4px 13px!important', borderRadius:'50px'}}>Prendre rendez-vous</Button>
                    <Button variant="contained" size="small" sx={{fontSize:'9px', padding:'6px 13px 4px 13px!important', borderRadius:'50px'}}>Contact</Button>

                </div>
            </Box>
        </Box>
    )
}