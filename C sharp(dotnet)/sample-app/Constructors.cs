class Employee{
        string name;
        int age;
        long phoneNo;
        string email;

    public Employee(int age, string name, string email, long phoneNo)
    {
        this.age = age;
        this.name = name;
        this.email = email;
        this.phoneNo = phoneNo;
    }

        public void DisplayDetails(){
            Console.WriteLine($"name:{name},age:{age},email:{email},phoneno:{phoneNo}");
        }
        
     }

     class Student
{
    public Student():this(100)
    {
        Console.WriteLine("default constructor");
    }
    
    public Student(int id):this(200,"thiru")
    {
        Console.WriteLine(id);
    }

    public Student(int id, string name)
    {
        Console.WriteLine($"iD :{id}, Nane : {name}");
    }

}