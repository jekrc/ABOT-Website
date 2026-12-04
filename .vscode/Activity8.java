import java.awt.event.*;
import javax.swing.*;

public class Activity8 extends JFrame {
    // Prices
    private static final double SOUP_PRICE = 25.00;
    private static final double COFFEE_PRICE = 20.00;
    private static final double SIOPAO_PRICE = 15.00;

    // Order checkboxes and quantity fields
    private JCheckBox chkSoup, chkCoffee, chkSiopao;
    private JTextField txtSoupQty, txtCoffeeQty, txtSiopaoQty;

    // Action buttons & bill/change fields
    private JButton btnComputeBill, btnClearAll, btnComputeChange, btnClose;
    private JTextField txtTotalBill, txtAmountGiven, txtChange;

    public Activity8() {
        setTitle("MJRC Restaurant - Activity 8");
        setDefaultCloseOperation(JFrame.DO_NOTHING_ON_CLOSE);
        setSize(360, 500);
        setLocationRelativeTo(null);
        setLayout(null);

        initComponents();
        attachListeners();
    }

    private void initComponents() {
        JLabel lblHeader = new JLabel("Choose Your Order and the number of orders:");
        lblHeader.setBounds(20, 15, 310, 22);
        add(lblHeader);

        // Soup row
        chkSoup = new JCheckBox("Soup: P25.00");
        chkSoup.setBounds(30, 45, 130, 25);
        add(chkSoup);

        txtSoupQty = new JTextField("0");
        txtSoupQty.setBounds(165, 45, 140, 25);
        add(txtSoupQty);

        // Coffee row
        chkCoffee = new JCheckBox("Coffee: P20.00");
        chkCoffee.setBounds(30, 80, 130, 25);
        add(chkCoffee);

        txtCoffeeQty = new JTextField("0");
        txtCoffeeQty.setBounds(165, 80, 140, 25);
        add(txtCoffeeQty);

        // Siopao row
        chkSiopao = new JCheckBox("Siopao: P15.00");
        chkSiopao.setBounds(30, 115, 130, 25);
        add(chkSiopao);

        txtSiopaoQty = new JTextField("0");
        txtSiopaoQty.setBounds(165, 115, 140, 25);
        add(txtSiopaoQty);

        // Compute Bill & Clear All & Total Bill label
        btnComputeBill = new JButton("Compute Bill");
        btnComputeBill.setBounds(20, 155, 110, 28);
        add(btnComputeBill);

        btnClearAll = new JButton("Clear All");
        btnClearAll.setBounds(135, 155, 90, 28);
        add(btnClearAll);

        JLabel lblTotalBill = new JLabel("Total Bill is:");
        lblTotalBill.setBounds(232, 158, 100, 22);
        add(lblTotalBill);

        // Total Bill field (non-editable)
        txtTotalBill = new JTextField();
        txtTotalBill.setBounds(20, 192, 300, 28);
        txtTotalBill.setEditable(false);
        add(txtTotalBill);

        // Amount Given
        JLabel lblAmountGiven = new JLabel("Amount Given:");
        lblAmountGiven.setBounds(125, 232, 110, 22);
        add(lblAmountGiven);

        txtAmountGiven = new JTextField();
        txtAmountGiven.setBounds(20, 260, 300, 28);
        add(txtAmountGiven);

        // Change (non-editable)
        JLabel lblChange = new JLabel("Change:");
        lblChange.setBounds(145, 300, 80, 22);
        add(lblChange);

        txtChange = new JTextField();
        txtChange.setBounds(20, 328, 300, 28);
        txtChange.setEditable(false);
        add(txtChange);

        // Compute Change & Close buttons
        btnComputeChange = new JButton("Compute Change");
        btnComputeChange.setBounds(95, 372, 150, 28);
        add(btnComputeChange);

        btnClose = new JButton("Close");
        btnClose.setBounds(130, 412, 80, 28);
        add(btnClose);
    }

    private void attachListeners() {
        btnComputeBill.addActionListener(e -> computeBill());
        btnClearAll.addActionListener(e -> clearAll());
        btnComputeChange.addActionListener(e -> computeChange());
        btnClose.addActionListener(e -> confirmExit());

        addWindowListener(new WindowAdapter() {
            @Override
            public void windowClosing(WindowEvent e) {
                confirmExit();
            }
        });
    }

    private void computeBill() {
        try {
            int soupQty = Integer.parseInt(txtSoupQty.getText().trim());
            int coffeeQty = Integer.parseInt(txtCoffeeQty.getText().trim());
            int siopaoQty = Integer.parseInt(txtSiopaoQty.getText().trim());

            if (soupQty < 0 || coffeeQty < 0 || siopaoQty < 0) {
                JOptionPane.showMessageDialog(this, "Invalid Input!", "Message", JOptionPane.INFORMATION_MESSAGE);
                return;
            }

            double total = 0.0;
            if (chkSoup.isSelected()) {
                total += soupQty * SOUP_PRICE;
            }
            if (chkCoffee.isSelected()) {
                total += coffeeQty * COFFEE_PRICE;
            }
            if (chkSiopao.isSelected()) {
                total += siopaoQty * SIOPAO_PRICE;
            }

            txtTotalBill.setText(String.valueOf(total));
        } catch (NumberFormatException ex) {
            JOptionPane.showMessageDialog(this, "Invalid Input!", "Message", JOptionPane.INFORMATION_MESSAGE);
        }
    }

    private void computeChange() {
        try {
            if (txtTotalBill.getText().trim().isEmpty()) {
                computeBill();
                if (txtTotalBill.getText().trim().isEmpty()) {
                    return;
                }
            }

            double totalBill = Double.parseDouble(txtTotalBill.getText().trim());
            double amountGiven = Double.parseDouble(txtAmountGiven.getText().trim());

            if (amountGiven < totalBill) {
                JOptionPane.showMessageDialog(this, "Kulang Bayad Nyo!", "Message", JOptionPane.INFORMATION_MESSAGE);
                txtChange.setText("");
                return;
            }

            double change = amountGiven - totalBill;
            txtChange.setText(String.valueOf(change));
        } catch (NumberFormatException ex) {
            JOptionPane.showMessageDialog(this, "Invalid Input!", "Message", JOptionPane.INFORMATION_MESSAGE);
        }
    }

    private void clearAll() {
        int choice = JOptionPane.showConfirmDialog(
                this,
                "Are you sure you want to clear?",
                "Confirm Clear",
                JOptionPane.YES_NO_OPTION
        );

        if (choice == JOptionPane.YES_OPTION) {
            chkSoup.setSelected(false);
            chkCoffee.setSelected(false);
            chkSiopao.setSelected(false);

            txtSoupQty.setText("0");
            txtCoffeeQty.setText("0");
            txtSiopaoQty.setText("0");

            txtTotalBill.setText("");
            txtAmountGiven.setText("");
            txtChange.setText("");
        }
    }

    private void confirmExit() {
        int choice = JOptionPane.showConfirmDialog(
                this,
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
        SwingUtilities.invokeLater(() -> {
            Activity8 frame = new Activity8();
            frame.setVisible(true);
        });
    }
}