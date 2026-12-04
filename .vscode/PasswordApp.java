import javax.swing.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class PasswordApp extends JFrame {
    private JPasswordField txtUsername;
    private JPasswordField txtPassword;
    private JButton btnOk;

    // Preset correct credentials for validation (change these as needed)
    private final String correctUsername = "admin";
    private final String correctPassword = "password123";
    private int attemptsLeft = 3;

    public PasswordApp() {
        setTitle("Password Authentication");
        setSize(330, 240);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        setLayout(null);

        // User Name Label & Field (Masked with '*')
        JLabel lblUsername = new JLabel("User Name");
        lblUsername.setBounds(40, 20, 100, 25);
        add(lblUsername);

        txtUsername = new JPasswordField();
        txtUsername.setBounds(40, 45, 230, 25);
        txtUsername.setEchoChar('*'); // Masking character
        add(txtUsername);

        // Password Label & Field (Masked with '*')
        JLabel lblPassword = new JLabel("Password:");
        lblPassword.setBounds(40, 80, 100, 25);
        add(lblPassword);

        txtPassword = new JPasswordField();
        txtPassword.setBounds(40, 105, 230, 25);
        txtPassword.setEchoChar('*'); // Masking character
        add(txtPassword);

        // Ok Button
        btnOk = new JButton("Ok");
        btnOk.setBounds(120, 145, 70, 30);
        add(btnOk);

        // Button Action Listener with try-catch
        btnOk.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                try {
                    validateCredentials();
                } catch (Exception ex) {
                    JOptionPane.showMessageDialog(null, "Error: " + ex.getMessage(), 
                            "Invalid Input", JOptionPane.ERROR_MESSAGE);
                }
            }
        });
    }

    private void validateCredentials() {
        String username = new String(txtUsername.getPassword()).trim();
        String password = new String(txtPassword.getPassword()).trim();

        if (username.isEmpty() || password.isEmpty()) {
            throw new IllegalArgumentException("Fields cannot be blank.");
        }

        if (username.equals(correctUsername) && password.equals(correctPassword)) {
            JOptionPane.showMessageDialog(this, "Password Accepted", "Message", JOptionPane.INFORMATION_MESSAGE);
            txtUsername.setEnabled(false);
            txtPassword.setEnabled(false);
            btnOk.setEnabled(false);
        } else {
            attemptsLeft--;
            if (attemptsLeft > 0) {
                JOptionPane.showMessageDialog(this, "Invalid Password", "Message", JOptionPane.WARNING_MESSAGE);
                txtPassword.setText("");
            } else {
                JOptionPane.showMessageDialog(this, "Invalid Password\nMaximum attempts reached. Textboxes disabled.", "Message", JOptionPane.ERROR_MESSAGE);
                txtUsername.setEnabled(false);
                txtPassword.setEnabled(false);
                btnOk.setEnabled(false);
            }
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(new Runnable() {
            @Override
            public void run() {
                new PasswordApp().setVisible(true);
            }
        });
    }
}