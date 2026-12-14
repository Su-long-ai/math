# Deep rows cannot contain a long affine line

**PROVED in sampling 2 of [the mixed-row theorem](original-mixed-row-transversality.md).**
This part uses the low-fold hypothesis for the original score.
Continue to write \(Q=m^{4+o(1)},\ N=n^2/Q^2=m^{2+o(1)}\),
\(B_e=\max(1,N/e)\) and \(L=m^{o(1)}\). Define
\[
             A_r(t)=\{z/Q^2:z\in D_t(r)\cap Q^2\mathbb Z^3\}.
\]
For typical choices and a typical row, for every fixed \(t\)
\[
              \boxed{\quad
     \max_{\ell\ {\rm affine\ line}} |A_r(t)\cap\ell|
                         \le N^{1/3+o(1)}=m^{2/3+o(1)} .\quad}       \tag{1}
\]
The line may vary with the row and with all the data.
For \(t\ge6\) the set \(A_r(t)\) itself has \(N^{1+o(1)}\)
elements. The proof is elementary; counting directions by
a generic incidence estimate is not needed.

## 1. The common digits

The first-coordinate difference \(h=\Delta x\) is divisible
by \(Q^2\) exactly when the whole triple difference in one
row is: use the Taylor expansion modulo \(Q^2\).
There are at most \(O_t(1+n^{2+o(1)}/Q^2)=LN\)
possible such first coordinates. Apply the
[mixed-row theorem, (3)](original-mixed-row-transversality.md)
in dimension one with the raw test. Subtracting a base shows
that any fibre at a prescribed raw difference in the row has
size at most \(L\) in triple values. Thus \(|A_r(t)|\le LN\).
For the lower at order six, the actual row has at least
\(m^{6-o(1)}\) positive six-sum triples by weighted Vinogradov.
The raw sum has one fixed residue modulo \(Q\), hence at most
\(Q\) residues modulo \(Q^2\). Subtract a base in a largest
part. This gives \(m^{6-o(1)}/Q=N^{1-o(1)}\) points, as claimed.

Inside the common stock \(K_e(s)\) of that theorem, write
\[
 (x,u,v)=(z_1,z_2,\ c_f z_1+b_f z_2+a_f z_3)
       \quad\text{for } f(X)=a_f X^3+b_f X^2+c_f X+d_f .
\]
This is an injective integer linear change. We will use:

* \(|x|\le L B_e\);
* the set of possible \(v\)'s has size \(\le L B_e\);
* the set of possible \(u\)'s **at \(x=v=0\)** has size \(\le L B_e\).

All three follow from the scalar bounds in
[§2](original-mixed-row-transversality.md#2-actual-common-kernels-including-all-singular-factors),
including at any fixed multiple of the word order. All integer
entries have polynomial height in \(m\).

## 2. Counting directions using overlap of actual multiples

Suppose a line contains at least \(R+1\) points of \(A_r(t)\)
for \(R\ge N^{1/3+\eta}\), with fixed \(\eta>0\).
It has nonzero raw direction by the raw fibre bound. Choose
\(R+1\) such points and subtract one base. In **the original
three coordinates** these differences are
\(j_i w\), \(1\le i\le R\), for distinct nonzero integer
\(j_i\) and one primitive integral vector \(w\) with \(w_1>0\).
Put \(e=\gcd(Q,j_1,\ldots,j_R)\).
For each \(p\mid Q\) not dividing \(e\), some \(j_i\) is
a unit modulo \(p\), so (6) of the mixed-row argument gives
\[
               w_3-3r w_2+3r^2 w_1=0\bmod p .
\]
Thus **one given direction** with this \(e\) occurs on at
most \(2^J e\) row labels, by CRT. The same pair need not
serve every prime factor.

In the coordinates of §1, the image of \(w\) is
\((a,b,c)\), with \(a>0\) and \(c\) the genuine score
coordinate. For these \(R\) witnesses,
\[
                  z(a,b,c)\in K_e(2t)
                    \quad(z=j_i/e)
\]
where the stock on this line is understood in the new
coordinates. In particular \(1\le a\le L B_e/R\), by the
range and distinctness of the nonzero integer multipliers.
The number of possible \(c\)'s, allowing all rows, is at
most \(L B_e/R\). Indeed for each nonzero \(c\) select one
witness set of \(R\) multipliers. Every nonzero \(cz\) in
the common score set has at most \(L\) signed integer
factorizations by the divisor bound. The one possible
\(c=0\) is harmless since \(R\le L B_e\).

Fix \(a,c\), and let \(\mathcal B\) be the set of remaining
\(b\)'s. Choose one \(R\)-element set \(T_b\) of admissible
multipliers per \(b\). They all lie in
\(0<|z|\le L B_e/a\), so Cauchy gives
\[
              \sum_{b,b'\in\mathcal B}|T_b\cap T_{b'}|
                      \ge \frac{|\mathcal B|^2 R^2 a}{L B_e}.        \tag{2}
\]
For one fixed \(b\), any off-diagonal overlap at \(z\)
gives a **nonzero** entry \(z(b-b')\) on the square axis of
\(K_e(4t)\), by subtraction at the same raw and score
coordinates. Each such integer determines \(z\) up to \(L\)
choices and then \(b'\) uniquely. Thus the left side is at
most \(|\mathcal B|(R+L B_e)\); in particular
\[
                          |\mathcal B|\le L B_e^2/(a R^2).
\]
Summing in \(a\) costs only a harmonic factor, and summing
in \(c\) gives at most \(L B_e^3/R^3\) possible directions.
The transformed direction labels are injective on the chosen
primitive vectors; they need not themselves be primitive.

If \(e>N\) then \(R\le L\), impossible. Otherwise multiply
by \(2^J e\) and sum over the fixed divisor list. At most
\[
                           L N^3/R^3
\]
rows are bad. This is a power-small fraction of
\(Q=N^{2+o(1)}\) at the stated threshold. The squared-size
bound transfers it to root-weighted rows. Sending \(\eta\)
to zero slowly proves (1).

## 3. A consequence for a new prime

The deep stock meets every rational rank-two quotient in
at least \(m^{4/3-o(1)}\) values, since the fibres are affine
lines. At a fresh fixed power \(p^h=m^{1+o(1)}\), or any
larger fixed exponent, a typical prime gives
\[
                   |A_r(6)\bmod p^h|\ge m^{2-o(1)}.
\]
Indeed \(A_r(6)+A_r(6)\subset A_r(12)\), so the set has
subpower doubling. In the
[three-coordinate profile](original-three-prime-powers.md)
the zero-subspace term has exponent two, line terms at least
\(1+4/3\), plane terms at least two even using a trivial
one-point image, and the ambient term at least three.
This does not assert a full profile already at exponent
\(2/3\); it would suffice to control **all** affine plane
fibres by \(m^{4/3+o(1)}\). Nor is there an upper bound here
for ordered global scalar octets.
