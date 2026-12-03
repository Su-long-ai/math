# C03 checkpoint 87 — native \(W_\square\) is not a separable gauge of the two-opposite first-phase product

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact integration no-go. Scalar eighth remains OPEN.

C01 now proves a one-character two-axis forward Bessel theorem for the product
of the two **opposite first B09 phases**
\[
\lambda_+(q,d)\lambda_-(q,d).
\]
Its only remaining stated typing obligation is whether the native A03
character
\[
\chi(W_\square(q,d))
\]
can be identified with that phase product up to source/target diagonal units.

This checkpoint refutes that shortcut.

There is one exact physical same-level \(2\times2\) covariance rectangle over
\(\mathbf F_{13}\) for \(P(X)=X^3+X\) such that

- all four covariance edges have eight distinct roots;
- every record has the same exact nonzero integer level
  \[
  t=390;
  \]
- all live original rows and first-phase factors are nonzero;
- the native centered product is constant,
  \[
  W_\square=9,
  \]
  on all four edges;
- but the opposite first-phase products are
  \[
  \begin{pmatrix}
  6&11\\
  1&3
  \end{pmatrix}.
  \]

Consequently the quotient
\[
R(q,d)
=
\frac{W_\square(q,d)}
{\lambda_+(q,d)\lambda_-(q,d)}
\]
has matrix
\[
\boxed{
\begin{pmatrix}
8&2\\
9&3
\end{pmatrix}
}
\tag{1}
\]
and
\[
8\cdot3
\not\equiv
2\cdot9
\pmod{13}.
\tag{2}
\]

Thus \(R(q,d)\) is not multiplicatively rank one on physical support. In
particular there do not exist vertex functions
\[
A(q),\qquad B(d)
\]
such that
\[
\boxed{
W_\square(q,d)
=
A(q)B(d)
\lambda_+(q,d)\lambda_-(q,d)
}
\tag{3}
\]
on the live covariance graph.

Therefore C01's same-character two-axis Bessel theorem cannot be inserted
into the native A03 scalar block merely by diagonal unitary conjugation.

## 1. Four exact-level record vertices

Take \(p=13\), \(P(X)=X^3+X\), and

\[
q_1=(1,2,11,12),
\qquad
q_2=(1,11,2,12),
\]
\[
d_1=(3,8,5,10),
\qquad
d_2=(10,5,8,3).
\tag{4}
\]

For a record \(r=(x,y,x',y')\), write
\[
t(r)
=
P(x)-P(y)-P(x')+P(y').
\]

Direct calculation gives
\[
\boxed{
t(q_1)=t(q_2)=t(d_1)=t(d_2)=390.
}
\tag{5}
\]

The first-prime row values are
\[
g(q_1)=5,\qquad
g(q_2)=12,\qquad
g(d_1)=4,\qquad
g(d_2)=9
\quad\pmod{13}.
\tag{6}
\]

Hence every cross edge \(q_i\leftrightarrow d_j\) is a distinct-row
same-exact-level covariance atom.

For each of the four edges, the union of the two four-root records is
\[
\{1,2,3,5,8,10,11,12\},
\]
so all eight physical roots are distinct.

## 2. Native A03 centered product

For one record
\[
q=(x,y,x',y')
\]
the alternate A04/A01 pairing is
\[
U(q)=(x,y'),
\qquad
V(q)=(y,x').
\]

For the oppositely oriented second record
\[
d=(u,v,u',v'),
\]
the corresponding pair vertices are
\[
U(d)=(u',v),
\qquad
V(d)=(v',u).
\]

For the depressed cubic,
\[
\Phi(a,b)=3(a^2+b^2).
\]

Thus
\[
A(q)=\Phi(U(q)),
\qquad
B(q)=\Phi(V(q)),
\]
and
\[
W_\square(q,d)
=
-\bigl(A(d)-A(q)\bigr)
 \bigl(B(d)-B(q)\bigr).
\tag{7}
\]

For both \(q_1,q_2\),
\[
(A,B)=(6,11)\pmod{13},
\tag{8}
\]
while for both \(d_1,d_2\),
\[
(A,B)=(7,2)\pmod{13}.
\tag{9}
\]

Therefore on **all four** cross edges
\[
\Delta A=1,\qquad
\Delta B=4,
\]
and
\[
\boxed{
W_\square=-1\cdot4=9\pmod{13}.
}
\tag{10}
\]

This is exactly the native A03 product character argument.

## 3. Two opposite first B09 phases

For
\[
q=(x,y,x',y'),
\qquad
d=(u,v,u',v'),
\]
write
\[
j_0=x-y,\quad j_1=x'-y',
\]
\[
k_0=u-v,\quad k_1=u'-v',
\]
and let the original row residues be \(g,h\).

The positive crossed first phase is
\[
\lambda_+
=
\frac{j_0}{k_0}
\left(1-\frac{g-h}{g}\right)
-\frac{k_0}{j_0},
\tag{11}
\]
while the opposite transition \(d'\to q'\) has
\[
\lambda_-
=
\frac{k_1}{j_1}
\left(1-\frac{h-g}{h}\right)
-\frac{j_1}{k_1}.
\tag{12}
\]

On the four exact physical edges one obtains

\[
\begin{array}{c|cc|c}
(q_i,d_j)&\lambda_+&\lambda_-&
\lambda_+\lambda_-\\
\hline
(q_1,d_1)&4&8&6\\
(q_1,d_2)&1&11&11\\
(q_2,d_1)&11&6&1\\
(q_2,d_2)&12&10&3
\end{array}
\tag{13}
\]

and every displayed factor is nonzero.

## 4. Failure of source-target separability

Since \(W_\square=9\) everywhere, the quotient
\[
R_{ij}
=
\frac{W_\square(q_i,d_j)}
{\lambda_+(q_i,d_j)\lambda_-(q_i,d_j)}
\]
is

\[
(R_{ij})
=
\begin{pmatrix}
9/6&9/11\\
9/1&9/3
\end{pmatrix}
=
\boxed{
\begin{pmatrix}
8&2\\
9&3
\end{pmatrix}
}
\pmod{13}.
\tag{14}
\]

If (3) held, then
\[
R_{ij}=A(q_i)B(d_j)
\]
would be multiplicatively rank one, so every \(2\times2\) minor would obey
\[
R_{11}R_{22}=R_{12}R_{21}.
\tag{15}
\]

But
\[
R_{11}R_{22}
=
8\cdot3
=
24
\equiv11,
\]
whereas
\[
R_{12}R_{21}
=
2\cdot9
=
18
\equiv5
\pmod{13}.
\tag{16}
\]

Hence (15) fails.

This rules out not only literal equality
\[
W_\square=\lambda_+\lambda_-,
\]
but every repair by separable vertex units.

## 5. What is and is not ruled out

This checkpoint does **not** contradict C01's same-character two-axis
Bessel theorem. That theorem is correct for the physical kernel
\[
\chi(\lambda_+\lambda_-).
\]

It also does not contradict the identity
\[
W_\square=-\Delta A\,\Delta B.
\]

It proves only that the two character kernels are genuinely different:
\[
\boxed{
\chi(W_\square)
\not\simeq_{\rm diag}
\chi(\lambda_+\lambda_-).
}
\tag{17}
\]

So the new \(n^{-1+o(1)}\) Bessel gain is not automatically available in
the native scalar character block.

The obstruction is stronger than CP86's one-edge statement
\[
\nu\ne\lambda:
\]
even the **two-opposite first-phase product**, which has the correct
vertex-attached two-axis form, is not the native product character up to
diagonal gauge.

## 6. Exact successor

Define the genuine edge quotient
\[
\boxed{
\Gamma(q,d)
=
\frac{W_\square(q,d)}
{\lambda_+(q,d)\lambda_-(q,d)}.
}
\tag{18}
\]

Checkpoint 87 proves \(\Gamma\) is genuinely nonseparable.

The highest-value next question is therefore not another Bessel theorem for
\(\lambda_+\lambda_-\). It is to classify \(\Gamma\):

1. express \(\Gamma\) in the normalized-row coordinates
   \[
   R(q)=(r_0,r_1),\qquad S(d)=(s_0,s_1)
   \]
   plus the already-retained natural potential coordinates;
2. determine whether fixing one endpoint and one \(\Gamma\)-value has
   \(M^{o(1)}\) fibre;
3. or prove that \(\Gamma\) itself supplies a second non-coboundary
   bounded-degree coordinate whose collision energy is already controlled by
   the C03/C01 pair-state machinery.

A successful factorization
\[
\chi(W_\square)
=
\chi(\lambda_+\lambda_-)\chi(\Gamma)
\]
must carry the **same** character through both factors. No independent
second character may be introduced.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
