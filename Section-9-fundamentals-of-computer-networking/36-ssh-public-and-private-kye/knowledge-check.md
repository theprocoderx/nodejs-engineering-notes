## 16. Knowledge Check

1. What is public-key cryptography, and why is it called asymmetric cryptography?

   **Answer:** Public-key cryptography is a cryptographic system that uses two mathematically related keys: a public key and a private key. It is called asymmetric cryptography because the two keys have different roles rather than using the same secret key for both operations.

2. What is the difference between a public key and a private key?

   **Answer:** A public key can be shared with other systems and is used to verify cryptographic signatures. A private key must remain secret and is used to generate those signatures.

3. What is a cryptographic key pair?

   **Answer:** A cryptographic key pair consists of a mathematically related public key and private key generated together using a cryptographic algorithm.

4. What is Ed25519?

   **Answer:** Ed25519 is a public-key digital signature algorithm based on elliptic-curve cryptography. It is commonly used for modern SSH authentication because it provides strong security and efficient performance.

5. What is the difference between symmetric and asymmetric cryptography?

   **Answer:** Symmetric cryptography uses the same secret key for encryption and decryption, whereas asymmetric cryptography uses a related public and private key pair for different cryptographic operations.

6. How does SSH public-key authentication work?

   **Answer:** The SSH client uses its private key to create a cryptographic signature. The SSH server verifies that signature using the corresponding public key stored in the user's `authorized_keys` file. If verification succeeds and server policies permit access, authentication is successful.

7. Does the SSH client send its private key to the remote server?

   **Answer:** No. The private key remains on the client machine. The client sends a cryptographic signature that the server verifies using the corresponding public key.

8. What is the purpose of the `authorized_keys` file?

   **Answer:** The `authorized_keys` file contains public keys authorized to authenticate to a particular SSH user account. OpenSSH checks this file when processing public-key authentication.

9. What is the difference between `id_ed25519` and `id_ed25519.pub`?

   **Answer:** `id_ed25519` is the private key and must remain secret. `id_ed25519.pub` is the corresponding public key and can be shared with remote systems.

10. What is passwordless SSH authentication?

    **Answer:** Passwordless SSH authentication allows a client to connect without entering the remote account password by using a private key whose corresponding public key is authorized by the SSH server. An encrypted private key may still require its own passphrase.

11. What does the SSH `-i` option do?

    **Answer:** The `-i` option specifies the identity file (private key) that SSH should use for authentication.

    Example:

    ```bash
    ssh -i ~/.ssh/id_ed25519 user@192.168.1.100
    ```

12. Why does OpenSSH reject a private key with permissions `0777`?

    **Answer:** Permissions `0777` allow the owner, group, and others to read and modify the file. OpenSSH rejects private keys with excessively permissive access because other users could potentially obtain the private key.

13. What does `chmod 600` do?

    **Answer:** It grants read and write permissions only to the file owner and removes all permissions from the group and others.

    ```bash
    chmod 600 id_ed25519
    ```

14. What is WSL metadata, and why was it required in our practical?

    **Answer:** WSL metadata allows Linux permission information to be stored for files on Windows-mounted drives. We enabled it because OpenSSH initially detected the Windows Desktop private key as having permissions `0777` and refused to load it.

15. What is the purpose of `/etc/wsl.conf`?

    **Answer:** `/etc/wsl.conf` is a configuration file used to customize WSL behavior, including boot settings, default users, and Windows drive automount options.

16. Why did we use `wsl --shutdown` after modifying `/etc/wsl.conf`?

    **Answer:** We used `wsl --shutdown` to terminate running WSL instances so that the updated mount configuration could take effect when Ubuntu started again.

17. What does the `[automount]` section do in `/etc/wsl.conf`?

    **Answer:** The `[automount]` section configures how Windows drives are automatically mounted inside WSL. In our practical, we enabled Linux metadata support with:

    ```ini
    [automount]
    options = "metadata"
    ```

18. Why did our first SSH key authentication attempt fail?

    **Answer:** OpenSSH refused to load the private key because the Windows-mounted file appeared to have permissions `0777`. The issue was resolved by enabling WSL metadata support and changing the permissions to `600`.

19. How did we verify that WSL metadata support was enabled?

    **Answer:** We inspected the mounted C: drive using:

    ```bash
    mount | grep ' /mnt/c '
    ```

    The output contained `metadata`, confirming that metadata support was active.

20. What was the purpose of the `chmod 600` command in our practical?

    **Answer:** It restricted access to the private key stored on the Windows Desktop so that only its owner could read and write it through the Linux permission model.

21. How did we connect Ubuntu WSL2 to Android Termux using SSH key authentication?

    **Answer:** We specified the Windows Desktop private key using `-i`, the Termux SSH port using `-p`, and the Android IP address and username.

    ```bash
    ssh -i /mnt/c/Users/user/Desktop/id_ed25519 \
        -p 8022 \
        u0_a311@192.168.31.155
    ```

22. How did we confirm that public-key authentication was successful?

    **Answer:** The SSH connection displayed the Termux welcome message without requesting the remote account password. This confirmed that the SSH server accepted the corresponding public key and verified the client's authentication proof.

23. Can the same SSH private key be used for SCP transfers?

    **Answer:** Yes. SCP can use the same private key for SSH-based authentication by specifying it with the `-i` option.

    ```bash
    scp -i /mnt/c/Users/user/Desktop/id_ed25519 \
        -P 8022 \
        app.js \
        u0_a311@192.168.31.155:~/
    ```

24. What is the difference between SSH client authentication and SSH server authentication?

    **Answer:** Client authentication verifies the identity of the user connecting to the server, whereas server authentication allows the client to verify the identity of the remote SSH server using its host key.

25. What should you do if SSH continues requesting the remote account password after specifying a private key?

    **Answer:** Verify that the matching public key is present in the remote account's `~/.ssh/authorized_keys` file, check the SSH directory and file permissions, confirm that the correct private key is being used, and inspect SSH authentication logs or verbose client output.

---

## 17. Next Lesson

Continue with the next topic in the networking curriculum.

**Learning direction:**

- Build on SSH authentication concepts.
- Understand how cryptographic authentication supports secure remote access.
- Apply networking concepts through practical experiments.
