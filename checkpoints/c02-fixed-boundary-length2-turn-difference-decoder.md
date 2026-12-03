# C02 checkpoint — one exact turn difference already decodes a fixed-boundary length-two arm

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED strengthening of the shortest-theta decoder. Scalar eighth remains OPEN.

The preceding checkpoint fixed the refined turn code \((D,Q)\).
For a clean length-two arm on fixed graph boundaries, \(Q\) is unnecessary.

Fix only
\[
D=P(d_1)-P(c_2)\ne0.
\]

Then both the inner companion pair \((d_1,c_2)\) and the outer companion
pair \((c_1,d_2)\) lie on fixed nonzero binary cubic-difference fibres.
Each is \(M^{o(1)}\), and the middle graph root is then determined.

Hence
\[
\boxed{
(X_0,X_2,t_1,t_2,D)
\Longrightarrow
M^{o(1)}\text{ clean physical length-two arms}.
}
\]

This gives a single exact scalar colour on C01's polynomial-arm \(C_4\)-theta.

---

## 1. Two-edge equations

Let
\[
e_1=(X_0,X_1,c_1,d_1),\qquad
e_2=(X_1,X_2,c_2,d_2)
\]
be a clean physical arm, with fixed signed exact levels
\[
P(X_0)-P(X_1)-P(c_1)+P(d_1)=t_1,
\tag{1}
\]
\[
P(X_1)-P(X_2)-P(c_2)+P(d_2)=t_2.
\tag{2}
\]

Fix the common graph boundaries \(X_0,X_2\) and put
\[
\boxed{
D=P(d_1)-P(c_2)\ne0.
}
\tag{3}
\]

The nonzero condition is the live B03 turn chart used on the conflict-free
theta.

---

## 2. Inner companion pair is divisor-thin

Equation (3) is already a fixed nonzero binary cubic difference.

Therefore
\[
\boxed{
\#\{(d_1,c_2)\in A^2:P(d_1)-P(c_2)=D\}
\le M^{o(1)}.
}
\tag{4}
\]

No divided-difference coordinate is required.

---

## 3. The outer companion difference is forced by D

Add (1) and (2):
\[
P(X_0)-P(X_2)-P(c_1)+P(d_2)
+P(d_1)-P(c_2)
=
t_1+t_2.
\]

Using (3),
\[
P(c_1)-P(d_2)
=
D+P(X_0)-P(X_2)-t_1-t_2.
\]

Define
\[
\boxed{
L_D
=
D+P(X_0)-P(X_2)-t_1-t_2.
}
\tag{5}
\]

Thus every arm with turn \(D\) satisfies
\[
\boxed{
P(c_1)-P(d_2)=L_D.
}
\tag{6}
\]

### \(L_D=0\) is impossible on a clean arm

If \(L_D=0\), injectivity of \(P\) on the retained monotone physical tail
gives
\[
c_1=d_2,
\]
contradicting the clean/root-private theta support.

Hence every actual arm has
\[
\boxed{L_D\ne0.}
\tag{7}
\]

The binary cubic-difference theorem therefore gives
\[
\boxed{
\#\{(c_1,d_2)\}\le M^{o(1)}.
}
\tag{8}
\]

---

## 4. The middle graph root is then fixed

After choosing \((d_1,c_2)\) and \((c_1,d_2)\), equation (1) gives
\[
P(X_1)
=
P(X_0)-P(c_1)+P(d_1)-t_1.
\tag{9}
\]

On the retained monotone tail this determines \(X_1\) uniquely.

Equation (2) is then only a consistency check.

Combining (4), (8), and (9):
\[
\boxed{
\#\{\text{clean physical arms with fixed }D\}
\le M^{o(1)}.
}
\tag{10}
\]

---

## 5. Consequence for the five-thirds theta

C01 proves that every surviving level
\[
A_t\ge n^{5/3-o(1)}
\]
contains a root-private common-boundary
\[
\theta_{2,L},
\qquad
L=n^{\chi+o(1)},\quad 0<\chi<1/12.
\]

All arms have the same \(X_0,X_2,t_1,t_2\).

By (10), one exact turn value \(D\) supports only \(M^{o(1)}\) arms.
Therefore the theta realizes
\[
\boxed{
n^{\chi-o(1)}
}
\tag{11}
\]
distinct exact nonzero turn differences \(D\).

So the shortest live theta already carries a polynomial-size **one-dimensional
exact arithmetic palette**.

This is stronger than merely having distinct refined \((D,Q)\) codes.

---

## 6. Why this is useful

The exact turn \(D\) is physical and survives all residue/lift bookkeeping.
It can be retained as a Hilbert colour at no power cost on the shortest
theta.

Any future return/voltage theorem may therefore split according to \(D\)
before introducing higher B03 code coordinates.

In particular, a candidate path invariant which is constant on many theta
arms must be constant across polynomially many distinct exact cubic
differences \(D\), not merely across many alternative realizations of one
turn cell.

That is the next algebraic rigidity target.

No global STATUS/HANDOFF edit is made.
