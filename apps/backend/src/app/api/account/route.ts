import prisma from "@/db";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(){
    const session = await getServerSession(authOptions);
  
    try {
        const accounts = await prisma.account.findMany({
            where:{
                userId: parseInt(session.user.id)
            }
        });
        return NextResponse.json({
            accounts
        }, {status:200});

    } catch (error){
            console.log(error)
            NextResponse.json({
                message: "Internal Server error"
            }, {status:500})
    }
}