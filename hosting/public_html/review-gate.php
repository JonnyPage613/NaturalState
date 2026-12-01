<?php
/* Public sample walkthrough. Real records are authorized independently by api.php. */
declare(strict_types=1);
header('Cache-Control: no-store');header('X-Robots-Tag: noindex, nofollow, noarchive');header('Referrer-Policy: no-referrer');header('X-Content-Type-Options: nosniff');
header("Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; media-src 'self'; img-src 'self' data: blob: https://basemap.nationalmap.gov https://elevation.nationalmap.gov https://sdmdataaccess.sc.egov.usda.gov; connect-src 'self' https://gis.arkansas.gov https://sdmdataaccess.sc.egov.usda.gov https://basemap.nationalmap.gov https://elevation.nationalmap.gov; worker-src blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'");
$path=parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);if(!is_string($path)){http_response_code(400);exit;}
$relative=rawurldecode(ltrim($path,'/'));if($relative==='')$relative='index.html';
$allowed=['study.html'=>'text/html; charset=utf-8','credentials.html'=>'text/html; charset=utf-8','first-steps.html'=>'text/html; charset=utf-8','start-here.html'=>'text/html; charset=utf-8','favicon.ico'=>'image/x-icon','employees.html'=>'text/html; charset=utf-8','customers.html'=>'text/html; charset=utf-8','projects.html'=>'text/html; charset=utf-8','inventory.html'=>'text/html; charset=utf-8','suppliers.html'=>'text/html; charset=utf-8','accounting.html'=>'text/html; charset=utf-8','planning.html'=>'text/html; charset=utf-8','readiness.html'=>'text/html; charset=utf-8','operations-intro.html'=>'text/html; charset=utf-8','review-complete.html'=>'text/html; charset=utf-8','review.html'=>'text/html; charset=utf-8','walkthrough.html'=>'text/html; charset=utf-8','siteworks.html'=>'text/html; charset=utf-8','system.html'=>'text/html; charset=utf-8','platform.html'=>'text/html; charset=utf-8','gis-plan.html'=>'text/html; charset=utf-8','receptionist.html'=>'text/html; charset=utf-8','index.html'=>'text/html; charset=utf-8','engineering.html'=>'text/html; charset=utf-8','workspace.html'=>'text/html; charset=utf-8','staff.html'=>'text/html; charset=utf-8','field.html'=>'text/html; charset=utf-8','proposal.html'=>'text/html; charset=utf-8','robots.txt'=>'text/plain'];
$allowed['audio.html']='text/html; charset=utf-8';
$allowed['directory.html']='text/html; charset=utf-8';
$ext=strtolower(pathinfo($relative,PATHINFO_EXTENSION));$types=['css'=>'text/css','js'=>'text/javascript','svg'=>'image/svg+xml','png'=>'image/png','jpg'=>'image/jpeg','jpeg'=>'image/jpeg','txt'=>'text/plain','woff2'=>'font/woff2','mp3'=>'audio/mpeg','m4a'=>'audio/mp4'];
if(!isset($allowed[$relative])&&!(str_starts_with($relative,'assets/')&&isset($types[$ext]))){http_response_code(404);exit;}
if($relative==='walkthrough.html'){header('Location: /index.html',true,302);exit;}
$base=realpath(__DIR__);$file=realpath(__DIR__.'/'.$relative);if(!$file||!str_starts_with($file,$base.DIRECTORY_SEPARATOR)||!is_file($file)){http_response_code(404);exit;}
header('Content-Type: '.($allowed[$relative]??$types[$ext]));
// Native audio seeking on phones uses byte ranges; keep the existing page gate intact.
if(in_array($ext,['mp3','m4a'],true)){
    $method=$_SERVER['REQUEST_METHOD'];
    if(!in_array($method,['GET','HEAD'],true)){header('Allow: GET, HEAD');http_response_code(405);exit;}
    $size=filesize($file);if($size===false||$size===0){http_response_code(500);exit;}
    $start=0;$end=$size-1;$partial=false;
    header('Accept-Ranges: bytes');
    if(isset($_SERVER['HTTP_RANGE'])){
        $range=trim($_SERVER['HTTP_RANGE']);
        if(!preg_match('/^bytes=(\d*)-(\d*)$/D',$range,$matches)||($matches[1]===''&&$matches[2]==='')){
            header('Content-Range: bytes */'.$size);http_response_code(416);exit;
        }
        if($matches[1]===''){
            $suffix=(int)$matches[2];
            if($suffix<=0){header('Content-Range: bytes */'.$size);http_response_code(416);exit;}
            $start=max(0,$size-$suffix);
        }else{
            $start=(int)$matches[1];
            if($matches[2]!=='')$end=min($end,(int)$matches[2]);
        }
        if($start>=$size||$start>$end){header('Content-Range: bytes */'.$size);http_response_code(416);exit;}
        $partial=true;
    }
    $stream=fopen($file,'rb');if($stream===false){http_response_code(500);exit;}
    if($partial){http_response_code(206);header('Content-Range: bytes '.$start.'-'.$end.'/'.$size);}
    $remaining=$end-$start+1;header('Content-Length: '.$remaining);
    if($method==='HEAD'){fclose($stream);exit;}
    fseek($stream,$start);
    while($remaining>0&&!feof($stream)&&!connection_aborted()){
        $chunk=fread($stream,min(65536,$remaining));if($chunk===false||$chunk==='')break;
        echo $chunk;$remaining-=strlen($chunk);
    }
    fclose($stream);exit;
}
if($_SERVER['REQUEST_METHOD']!=='HEAD')readfile($file);
