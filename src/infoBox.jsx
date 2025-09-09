import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import "./InfoBox.css"
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default function InfoBox({info}){

    
    const cold_url = 
    "https://images.unsplash.com/photo-1641672222794-536ad524a929?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const hot_url = 
    "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const rain_url = 
    "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return(
        <div className="InfoBox">
          

             <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={
            info.humidity > 80
            ? rain_url
            : info.temp > 15
            ? hot_url
            : cold_url
          }
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" style={{textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center"}} >
            {info.city} &nbsp; {
            info.humidity > 80
            ? <ThunderstormIcon/>
            : info.temp > 15
            ? <SunnyIcon/>
            : <AcUnitIcon/>
          }
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}  >
                <p>Temperature = {info.temp}&deg;C</p>
                <p>Humidity = {info.humidity}</p>
                <p>Min Temp = {info.tempMin}&deg;C</p>
                <p>Max Temp = {info.tempMax}&deg;C </p>
                <p>The weather can be described as <i> {info.weather} </i>and feels {info.feelsLike}&deg;C </p>

          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </div>
    )
}