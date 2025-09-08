import prisma from "@/db";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    const { name, bank, balance} = await req.json();
    const session = await getServerSession(authOptions);


    try {
        await prisma.account.create({
            data:{
                number: Math.random()*10000000,
                name,
                bank,
                balance,
                user: { connect :{id: parseInt(session.user.id)}}
            }
        });

        return NextResponse.json({
            message: 'Account opened'
        }, {status:201});

    } catch (error) {
        console.log(error);
        return NextResponse.json({
            error: "Internal Server Error"
        }, {status:500})
        
    }

    
}