import javax.swing.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class PaUSOShirtsFrame extends JFrame {
    private JComboBox<String> sizeComboBox;
    private JTextField quantityTextField;
    private JTextField totalBillTextField;
    private JButton okButton;

    public PaUSOShirtsFrame() {
        // Frame Settings
        setTitle("Pa-USO Shirts");
        setSize(350, 250);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        setLayout(null);

        // Size Label & ComboBox
        JLabel sizeLabel = new JLabel("Size:");
        sizeLabel.setBounds(30, 30, 80, 25);
        add(sizeLabel);

        String[] sizes = {"Small", "Medium", "Large"};
        sizeComboBox = new JComboBox<>(sizes);
        sizeComboBox.setBounds(120, 30, 160, 25);
        add(sizeComboBox);

        // Quantity Label & TextField
        JLabel qtyLabel = new JLabel("How many?");
        qtyLabel.setBounds(30, 70, 80, 25);
        add(qtyLabel);

        quantityTextField = new JTextField();
        quantityTextField.setBounds(120, 70, 160, 25);
        add(quantityTextField);

        // OK Button
        okButton = new JButton("OK");
        okButton.setBounds(120, 110, 160, 30);
        add(okButton);

        // Total Bill Label & TextField (Non-editable)
        JLabel totalLabel = new JLabel("Total Bill:");
        totalLabel.setBounds(30, 150, 80, 25);
        add(totalLabel);

        totalBillTextField = new JTextField();
        totalBillTextField.setBounds(120, 150, 160, 25);
        totalBillTextField.setEditable(false); // Must not be editable
        add(totalBillTextField);

        // Button Action Listener
        okButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                calculateTotalBill();
            }
        });
    }

    private void calculateTotalBill() {
        try {
            // Validate and parse quantity using try...catch
            String qtyText = quantityTextField.getText().trim();
            if (qtyText.isEmpty()) {
                throw new NumberFormatException("Quantity cannot be empty.");
            }
            
            int quantity = Integer.parseInt(qtyText);
            if (quantity <= 0) {
                JOptionPane.showMessageDialog(this, "Please enter a quantity greater than zero.", "Invalid Input", JOptionPane.ERROR_MESSAGE);
                return;
            }

            // Confirmation Dialog ("Are you sure?")
            int confirm = JOptionPane.showConfirmDialog(
                    this, 
                    "Are you sure?", 
                    "Confirmation Dialog", 
                    JOptionPane.YES_NO_OPTION
            );

            // If user clicks YES (0)
            if (confirm == JOptionPane.YES_OPTION) {
                String selectedSize = (String) sizeComboBox.getSelectedItem();
                int unitPrice = 0;

                // Determine price based on size
                switch (selectedSize) {
                    case "Small":
                        unitPrice = 200;
                        break;
                    case "Medium":
                        unitPrice = 250;
                        break;
                    case "Large":
                        unitPrice = 300;
                        break;
                }

                int totalBill = unitPrice * quantity;
                totalBillTextField.setText("P" + totalBill);
            }

        } catch (NumberFormatException ex) {
            JOptionPane.showMessageDialog(
                    this, 
                    "Invalid quantity! Please enter a valid whole number.", 
                    "Input Error", 
                    JOptionPane.ERROR_MESSAGE
            );
            quantityTextField.requestFocus();
        }
    }

    public static void main(String[] args) {
        // Run the GUI on the Event Dispatch Thread
        SwingUtilities.invokeLater(new Runnable() {
            @Override
            public void run() {
                new PaUSOShirtsFrame().setVisible(true);
            }
        });
    }
}