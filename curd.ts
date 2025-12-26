import { prisma } from "./lib/prisma";

async function run(){

    // const createUser = await prisma.user.create({
    //     data: {
    //         name : "monirul islam rahman",
    //         email : "monirul@gmail.com",
            
    //     }
    // })
   
    // const createPost = await prisma.post.create({
    //     data:{
    //         title:"books",
    //         content:"sincefiction book",
    //         authorId:1
    //     }
    // })
    // console.log(createPost);


    // const createProfile = await prisma.profile.create({
    //     data:{
    //         bio: "web dev at ph",
    //         userId: 1
    //     }
    // })
    // console.log("created post", createProfile);

    // const user =await prisma.user.findMany({
    //     include:{
    //         posts:true,
    //         profile:true
    //     }
    // })
    // console.log(user);


    // const updateUser = await prisma.profile.update({
    //     where:{
    //         userId:1
    //     },
    //     data:{
    //         bio:"developer"
           
    //     },
    //     select:{
    //         id:true,
    //         bio:true,
    //         user:true
            
    //     }
    // })
    // console.log(updateUser);



    const getUserDataById= await prisma.user.findUnique({
        where:{
            id:2
        },
        include:{
            posts:true,
            profile:true
        }
    })
    console.log(getUserDataById);


    //delete user
    // const deleteUser= await prisma.user.delete({
    //     where:{
    //         id:2
    //     }
    // })
    // console.log("deleted user",deleteUser);


    //upsert
    const upsert= await prisma.user.upsert({
        where:{
            email:"abc@gmail.com"
        },
        update:{
            name:"rahman"
        },
        create:{
            name:'rahmen',
            email:"rahman@gmail.com"
        }
    })
    console.log(upsert);
}
run()