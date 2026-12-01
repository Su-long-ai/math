# A01 — weighted near-diagonal dispersion of the exact switching frequency

Status: **PROVED positive-measure theorem.**  The signed aggregation across switching frequencies remains OPEN.

Fix a good first prime \(p\) and an exact scalar level \(t\).  Let
\[
E_{p,t}
\]
be any retained marked-edge subfamily, with genuine conditional positive weights
\[
\lambda_e\ge0,\qquad
W_p(t)=\sum_{e\in E_{p,t}}\lambda_e.
\]

For
\[
e=(U,V),\qquad U=(x,w),
\]
write the exact integer outer pair-score sum
\[
C_{\mathbf Z}(e)=T(U)=P(x)+P(w).
\]
Because the edge has exact scalar level \(t\),
\[
T(V)=C_{\mathbf Z}(e)-t.
\]

## 1. Fixed exact \((t,C)\) has subpower many physical edges

The positive-domain two-sum theorem for a fixed integral cubic gives, uniformly in every attained integer \(C\),
\[
\#\{(x,w)\in A^2:P(x)+P(w)=C\}
\ll_{P,\eta}M^\eta.
\tag{1}
\]
The same theorem at \(C-t\) gives
\[
\#\{(y,z)\in A^2:P(y)+P(z)=C-t\}
\ll_{P,\eta}M^\eta.
\tag{2}
\]
Hence
\[
\boxed{
\#\{e\in E_{p,t}:C_{\mathbf Z}(e)=C\}
\ll_{P,\eta}M^\eta.
}
\tag{3}
\]

The first-prime color and every generic deletion only decrease this fibre.

Since every conditional atom satisfies
\[
\lambda_e\le n^{-2},
\]
the exact-\(C\) mass
\[
\nu_{p,t}(C)
=
\sum_{\substack{e\in E_{p,t}\\C_{\mathbf Z}(e)=C}}\lambda_e
\]
obeys
\[
\boxed{
\|\nu_{p,t}\|_\infty
\ll_{P,\eta}M^\eta n^{-2}.
}
\tag{4}
\]
Also
\[
\|\nu_{p,t}\|_1=W_p(t).
\tag{5}
\]

## 2. Switching-frequency positive measure

For an exact integer switching frequency \(\tau\), define
\[
\rho_{p,t}(\tau)
=
\sum_C
\nu_{p,t}(C)\nu_{p,t}(C+\tau).
\tag{6}
\]
This is exactly the positive base mass of ordered same-\((p,t)\) edge pairs with
\[
\Delta_{\rm sw}=\tau.
\]

From (4)--(5),
\[
\boxed{
\rho_{p,t}(\tau)
\le
\|\nu_{p,t}\|_\infty\|\nu_{p,t}\|_1
\ll
M^\eta n^{-2}W_p(t)
}
\tag{7}
\]
uniformly in \(\tau\).

Moreover
\[
\sum_\tau\rho_{p,t}(\tau)
=
W_p(t)^2.
\tag{8}
\]
Therefore
\[
\boxed{
\sum_\tau\rho_{p,t}(\tau)^2
\le
\|\rho_{p,t}\|_\infty
\|\rho_{p,t}\|_1
\ll
M^\eta n^{-2}W_p(t)^3.
}
\tag{9}
\]

This is a weighted near-diagonal additive-energy theorem for the exact switching frequency.

## 3. Fourier form

Let
\[
\widehat\nu_{p,t}(\theta)
=
\sum_C\nu_{p,t}(C)e(\theta C).
\]
Then
\[
\rho_{p,t}(\tau)
\]
is the additive autocorrelation of \(\nu_{p,t}\), so Parseval gives
\[
\int_0^1
|\widehat\nu_{p,t}(\theta)|^4\,d\theta
=
\sum_\tau\rho_{p,t}(\tau)^2.
\]
Hence
\[
\boxed{
\int_0^1
|\widehat\nu_{p,t}(\theta)|^4\,d\theta
\ll
M^\eta n^{-2}W_p(t)^3.
}
\tag{10}
\]

Thus the exact pair-score-sum coordinate has a genuine fourth-moment gain under the real first-prime normalization.

## 4. Consequence for the live signed problem

The preceding checkpoint proves, for every nonprincipal character and every fixed \(\tau\),
\[
|C_{p,t,\tau}(\chi)|
\le
36p\sum_e\lambda_e^2.
\]
The present theorem shows independently that no switching frequency can carry more than
\[
M^\eta n^{-2}W_p(t)
\]
positive pair mass.

Therefore a failure of modular dispersion cannot be blamed on:

- one exceptional exact pair-score sum \(C\);
- one exceptional switching frequency \(\tau\);
- or high additive energy of the positive \(C\)-distribution.

The only surviving possibility is coherent phase alignment of **many distinct, individually light switching frequencies** in the character-twisted sum
\[
\sum_{\tau\ne0}C_{p,t,\tau}(\chi).
\]

This identifies the next target sharply: obtain a signed Fourier estimate in the switching-frequency variable, rather than another positive fibre bound.
