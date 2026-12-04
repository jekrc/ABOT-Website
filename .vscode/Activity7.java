import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class Activity7 extends JFrame {

    // Login components
    private JTextField txtUserName;
    private JPasswordField txtPassword;
    private JButton btnOk;

    // Ordering components
    private JCheckBox chkMeal1;
    private JCheckBox chkMeal2;
    private JCheckBox chkMeal3;
    private JComboBox<String> cmbDrinks;
    private JRadioButton rbExtraRice;
    private JRadioButton rbNoExtraRice;
    private ButtonGroup riceGroup;
    private JButton btnCompute;
    private JTextField txtTotalBill;
    private JButton btnClear;
    private JButton btnClose;

    // Expected password (you can change this as needed)
    private static final String CORRECT_PASSWORD = "123";

    public Activity7() {
        setTitle("Jolly McKing");
        setSize(420, 440);
        setDefaultCloseOperation(JFrame.DO_NOTHING_ON_CLOSE);
        setLocationRelativeTo(null);
        setLayout(null);

        initComponents();
        setOrderingEnabled(false); // Disabled upon loading
        addListeners();
    }

    private void initComponents() {
        // User Name & Password
        JLabel lblUserName = new JLabel("User Name");
        lblUserName.setBounds(30, 20, 100, 25);
        add(lblUserName);

        txtUserName = new JTextField();
        txtUserName.setBounds(130, 20, 200, 25);
        add(txtUserName);

        JLabel lblPassword = new JLabel("Password:");
        lblPassword.setBounds(30, 55, 100, 25);
        add(lblPassword);

        txtPassword = new JPasswordField();
        txtPassword.setBounds(130, 55, 140, 25);
        add(txtPassword);

        btnOk = new JButton("Ok");
        btnOk.setBounds(280, 55, 55, 25);
        add(btnOk);

        // Ordering Section
        JLabel lblChooseOrder = new JLabel("Choose Your Order:");
        lblChooseOrder.setBounds(130, 90, 150, 25);
        add(lblChooseOrder);

        chkMeal1 = new JCheckBox("Value Meal #1: P25.00");
        chkMeal1.setBounds(90, 120, 200, 25);
        add(chkMeal1);

        chkMeal2 = new JCheckBox("Value Meal #2: P30.00");
        chkMeal2.setBounds(90, 150, 200, 25);
        add(chkMeal2);

        chkMeal3 = new JCheckBox("Value Meal #3: P35.00");
        chkMeal3.setBounds(90, 180, 185, 25);
        add(chkMeal3);

        cmbDrinks = new JComboBox<>(new String[]{"Coke", "Sprite", "Royal", "Iced Tea"});
        cmbDrinks.setBounds(280, 180, 85, 25);
        add(cmbDrinks);

        rbExtraRice = new JRadioButton("Extra Rice");
        rbExtraRice.setBounds(40, 215, 105, 25);
        add(rbExtraRice);

        rbNoExtraRice = new JRadioButton("No Extra Rice");
        rbNoExtraRice.setBounds(150, 215, 115, 25);
        add(rbNoExtraRice);

        riceGroup = new ButtonGroup();
        riceGroup.add(rbExtraRice);
        riceGroup.add(rbNoExtraRice);

        btnCompute = new JButton("Compute");
        btnCompute.setBounds(275, 215, 95, 25);
        add(btnCompute);

        JLabel lblTotalBill = new JLabel("Total Bill is:");
        lblTotalBill.setBounds(40, 255, 90, 25);
        add(lblTotalBill);

        txtTotalBill = new JTextField("0.0");
        txtTotalBill.setBounds(130, 255, 180, 25);
        txtTotalBill.setEditable(false); // Must not be altered
        add(txtTotalBill);

        btnClear = new JButton("Clear");
        btnClear.setBounds(130, 300, 80, 30);
        add(btnClear);

        btnClose = new JButton("Close");
        btnClose.setBounds(225, 300, 85, 30);
        add(btnClose);
    }

    private void setOrderingEnabled(boolean enabled) {
        chkMeal1.setEnabled(enabled);
        chkMeal2.setEnabled(enabled);
        chkMeal3.setEnabled(enabled);
        cmbDrinks.setEnabled(enabled);
        rbExtraRice.setEnabled(enabled);
        rbNoExtraRice.setEnabled(enabled);
        btnCompute.setEnabled(enabled);
        txtTotalBill.setEnabled(enabled);
        btnClear.setEnabled(enabled);
        // Note: btnClose remains usable so the user can exit anytime
    }

    private void clearOrderPart() {
        chkMeal1.setSelected(false);
        chkMeal2.setSelected(false);
        chkMeal3.setSelected(false);
        cmbDrinks.setSelectedIndex(0);
        riceGroup.clearSelection();
        txtTotalBill.setText("0.0");
    }

    private void addListeners() {
        // OK button: validate password
        btnOk.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                String enteredPassword = new String(txtPassword.getPassword());
                if (enteredPassword.equals(CORRECT_PASSWORD)) {
                    setOrderingEnabled(true);
                } else {
                    JOptionPane.showMessageDialog(
                            Activity7.this,
                            "Invalid Password",
                            "Message",
                            JOptionPane.INFORMATION_MESSAGE
                    );
                    setOrderingEnabled(false);
                }
            }
        });

        // Compute button: calculate total bill
        btnCompute.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                try {
                    double meal1Price = chkMeal1.isSelected() ? Double.parseDouble("25.00") : 0.0;
                    double meal2Price = chkMeal2.isSelected() ? Double.parseDouble("30.00") : 0.0;
                    double meal3Price = chkMeal3.isSelected() ? Double.parseDouble("35.00") : 0.0;
                    double extraRicePrice = rbExtraRice.isSelected() ? Double.parseDouble("25.00") : 0.0;

                    double total = meal1Price + meal2Price + meal3Price + extraRicePrice;
                    txtTotalBill.setText(String.valueOf(total));
                } catch (NumberFormatException ex) {
                    JOptionPane.showMessageDialog(
                            Activity7.this,
                            "Invalid Input!",
                            "Error",
                            JOptionPane.ERROR_MESSAGE
                    );
                }
            }
        });

        // Clear button: confirm before clearing ordering part
        btnClear.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                int choice = JOptionPane.showConfirmDialog(
                        Activity7.this,
                        "Are you sure you want to clear?",
                        "Confirm Clear",
                        JOptionPane.YES_NO_OPTION
                );
                if (choice == JOptionPane.YES_OPTION) {
                    clearOrderPart();
                }
            }
        });

        // Close button: confirm before closing frame
        btnClose.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                confirmAndExit();
            }
        });

        // Window X button: also ask before exiting
        addWindowListener(new WindowAdapter() {
            @Override
            public void windowClosing(WindowEvent e) {
                confirmAndExit();
            }
        });
    }

    private void confirmAndExit() {
        int choice = JOptionPane.showConfirmDialog(
                Activity7.this,
                "Are you sure you want to exit?",
                "Confirm Exit",
                JOptionPane.YES_NO_OPTION
        );
        if (choice == JOptionPane.YES_OPTION) {
            dispose();
            System.exit(0);
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(new Runnable() {
            @Override
            public void run() {
                new Activity7().setVisible(true);
            }
        });
    }
}