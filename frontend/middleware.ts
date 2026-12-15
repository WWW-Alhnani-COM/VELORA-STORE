import {NextRequest,NextResponse} from "next/server";

export function middleware(request:NextRequest){
 if(request.nextUrl.pathname!=="/")return NextResponse.next();
 const language=request.nextUrl.searchParams.get("lang");
 if(language!=="ar"&&language!=="en")return NextResponse.next();
 const destination=request.nextUrl.clone();
 destination.pathname=`/share/${language}`;
 return NextResponse.rewrite(destination);
}

export const config={matcher:["/"]};
