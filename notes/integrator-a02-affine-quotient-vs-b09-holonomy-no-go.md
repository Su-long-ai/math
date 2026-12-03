# Integrator — the saving A02 affine-center quotient is not a vertex gauge of opposite B09 holonomies

**Status: PROVED clean exact-level typing no-go. Scalar eighth remains OPEN.**

The moving-denominator scalar checkpoint proves a genuine complete operator saving for
\[
Q_{\rm aff}
:=\Delta-\Theta
=\frac{\Delta A\,\Delta B}{6\,\Delta\Sigma}
=-\frac{W_\square}{6\,\Delta\Sigma}.
\tag{1}
\]
A tempting bridge is to identify this saving A02 character, up to source/target diagonal gauges, with a natural product or conjugate-product of the two opposite literal B09 quotient holonomies.

The same clean \(p=47\) exact-level fixture already used to rule out the corresponding shortcut for \(W_\square\) disproves this stronger identification as well.

## 1. Physical fixture and A02 dictionary

Work over
\[
P(X)=X^3+X,\qquad p=47.
\]
Use
\[
\begin{aligned}
q_1&=((0,4),(1,10)),&
q_2&=((1,10),(17,19)),\\
d_1&=((18,12),(33,32)),&
d_2&=((30,28),(18,12)).
\end{aligned}
\tag{2}
\]
All four records have the same exact nonzero level \(t=940=20p\), every cross cell is endpoint-disjoint, and the retained root core is first-prime injective.

For a cell \((q_i,d_j)\), write
\[
q=((x,y),(x',y')),\qquad d=((u,v),(u',v')).
\]
The actual A02 pair dictionary is
\[
U_0=(x,v),\quad V_0=(y,u),\qquad
U_1=(u',y'),\quad V_1=(v',x').
\tag{3}
\]
Hence
\[
\Sigma_0=x+y+u+v,qquad
\Sigma_1=x'+y'+u'+v',
\]
and
\[
L:=\Delta\Sigma=\Sigma_1-\Sigma_0.
\tag{4}
\]

The existing A03 table gives
\[
W_\square=
\begin{pmatrix}
6&10\\
27&26
\end{pmatrix}.
\tag{5}
\]
Direct evaluation of (4) gives
\[
L=
\begin{pmatrix}
42&26\\
13&44
\end{pmatrix},
\tag{6}
\]
so every cell lies on the live \(L\ne0\) branch.

Therefore (1) gives
\[
\boxed{
Q_{\rm aff}=
\begin{pmatrix}
19&15\\
34&38
\end{pmatrix}
}
\qquad\text{in }\mathbf F_{47}.
\tag{7}
\]

## 2. Opposite literal B09 holonomies

On the same four cells, the already verified opposite quotient holonomies are
\[
\theta_+=
\begin{pmatrix}
12&7\\
32&5
\end{pmatrix},
\qquad
\theta_-=
\begin{pmatrix}
46&32\\
5&3
\end{pmatrix}.
\tag{8}
\]

For signs \((\varepsilon_+,\varepsilon_-)\in\{\pm1\}^2\), define
\[
R_{ij}^{(\varepsilon_+,\varepsilon_-)}
=
\frac{Q_{{\rm aff},ij}}
{\theta_{+,ij}^{\varepsilon_+}
 \theta_{-,ij}^{\varepsilon_-}}.
\tag{9}
\]

If there were source/target units \(a(q),b(d)\) with
\[
Q_{\rm aff}(q,d)
=
a(q)b(d)\,
\theta_+(q,d)^{\varepsilon_+}
\theta_-(q,d)^{\varepsilon_-},
\tag{10}
\]
then the \(2\times2\) ratio matrix (9) would have multiplicative rank one.

The four ratio matrices are
\[
R^{(+,+)}=
\begin{pmatrix}18&20\\29&37\end{pmatrix},
\quad
R^{(+,-)}=
\begin{pmatrix}18&35\\20&4\end{pmatrix},
\tag{11}
\]
\[
R^{(-,+)}=
\begin{pmatrix}7&40\\39&32\end{pmatrix},
\quad
R^{(-,-)}=
\begin{pmatrix}7&23\\35&6\end{pmatrix}.
\tag{12}
\]

Their cross products are respectively
\[
8\ne16,\qquad
25\ne42,\qquad
36\ne9,\qquad
42\ne6
\pmod{47}.
\tag{13}
\]
Thus every natural orientation fails the rank-one test.

Therefore
\[
\boxed{
Q_{\rm aff}
\ne
a(q)b(d)\,
\theta_+^{\varepsilon_+}\theta_-^{\varepsilon_-}
}
\tag{14}
\]
on live physical support for every \((\varepsilon_+,\varepsilon_-)\in\{\pm1\}^2\).

## 3. Consequence

The exact \(O(p^{3/2})\) operator for
\[
\chi\!\left(\frac{\Delta A\Delta B}{\Delta\Sigma}\right)
\]
is a genuine new A02 theorem, but it is **not** the already-typed opposite B09 quotient-holonomy operator in diagonal vertex coordinates.

Hence the simplest same-atom bridge
\[
\text{literal opposite B09 quotient holonomies}
\longrightarrow
\text{A02 reciprocal-}\Delta\Sigma\text{ quotient}
\]
is false.

This sharpens the historical no-go for \(W_\square\): even after inserting the reciprocal center denominator that produces the new \(p^{3/2}\) spectrum, no natural product/conjugate of the two opposite B09 holonomies becomes the A02 character up to source/target gauges.

## 4. What survives

This does not invalidate

* the A02 affine-center Mellin quotient norm \(O(p^{3/2})\);
* the literal reverse-mixed B09 operator;
* the exact row-carry/B09 commutation;
* the native A03 character coordinate \(W_\square\).

It rules out only their **diagonal-gauge identification**.

The live spectral target is therefore a genuinely joint nonseparable kernel, with the same physical character retained, or a structural inverse proving that near-correlation forces an already-paid characteristic-zero carrier.

No second independent character may be inserted.

**Main theorem remains open.**
