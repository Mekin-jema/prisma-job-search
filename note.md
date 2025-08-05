**Why ORM**
* ORM is a tool that helps you work with a database using  regular code instead of writting SQL manually
* Easier to write and read :YOu can use the same language your are coding in (like Javascript)
* Safer:it helps prevent mistakes like SQL injetions
* Faster developement: You don't have to write SQL for common actions (like creating,reding and udpating data)
* Clear models :You can define your data as code, so it's easy to see the structure

* Prisma is really good compared to other ORMS is 3 areas:
  **TypeSafety,Performance , and COmmunity**

  **Installation and seup of Prisma**
  * install both the prisma and @prisma/client(allow us to access and interact with Prisma using javascript and typescript project)
     ```
     npm i prisma @prisma/client
**Initiaize the prima using below command** 
* install  
     ``` 
     npx prisma  init 
   * this command creates foulder called Prisma having schema.prisma having the following files
     ```.prisma
   generator client {
    proivider:"prisma-client-js
    output:"../generated/prisma
   }
   database db {
    provider:'postgresql'
    url:env('DATABASE_URL')
   }
* setup prisma schema
    ``` 
    generator client {
    provider = "prisma-client-js"
    output="./generated/prisma"
    }

    datasource db {
        provider = "postgresql"
        url=env("DATABASE_URL")
    }

    model User{
        id String @id  @default(uuid())
        name String 
        createdAt DateTime @default(now())
        email String @unique()
    }
* And then migrate the  new schema using this command
  ``` 
   npx prisma migrate dev --name init

