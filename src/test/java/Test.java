import com.vish.nexgen.validation.Validator;

public class Test {
    public static void main(String[] args) {
//
//        MailServiceProvider.getInstance().start();
//        VerificationMail verificationMail = new VerificationMail("anjana.jiat@gmail.com", "123456");
//        MailServiceProvider.getInstance().sendMail(verificationMail);

//        SessionFactory sessionFactory = HibernateUtil.getSessionFactory();
//        String s = AppUtil.generateCode();
//        System.out.println(s);
//        try (Session s = HibernateUtil.getSessionFactory().openSession()) {
//            User user = s.createQuery("FROM User u WHERE u.id=:x", User.class)
//                    .setParameter("x", 3)
//                    .getSingleResult();
//
//
//        }
        String orderCode = "Order25";

        int orderId = Integer.parseInt(orderCode.replaceAll(Validator.NON_DIGIT_PATTERN, ""));
        System.out.println(orderId);
    }
}
