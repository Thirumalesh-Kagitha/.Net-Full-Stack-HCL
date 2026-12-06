class Resource {
   synchronized void res1() {
        for (int i = 0; i <= 10; i++) {
            System.out.println(i);
            try {
                Thread.sleep(2000);
            } catch (Exception e) {
                System.out.println("Handled");
            }
        }
    }

  synchronized  void res2() {
        for (int i = 30; i <= 40; i++) {
            System.out.println(i);
            try {
                Thread.sleep(3000);
            } catch (Exception e) {
                System.out.println("Handled");
            }
        }
    }
}

class Demo extends Thread {
    Resource r1;

    Demo(Resource r1) {
        this.r1 = r1;
    }

    public void run() {
        r1.res1();
    }

}

class Test implements Runnable {
    Resource r1;
    
    Test(Resource r1) {
        this.r1 = r1;
    }
    
    public void run() {
        r1.res2();
    }
}

class MainClass {
    static int a;
    public static void main(String[] args) {
        Resource r2 = new Resource();
        Resource r3 = new Resource();
        System.out.println(r2);
        System.out.println(r3);
        Demo d1 = new Demo(r2);
        Thread th1 = new Thread(d1);
        th1.start();
        
        System.out.println(a);
        Test t1=new Test(r2);
        Thread th2 = new Thread(t1);
        th2.start();

        System.out.println(th1.getName());
        System.out.println(th2.getName());

    }
}