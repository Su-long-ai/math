# A09 — unequal-level switching identity and the loss of the balanced inverse

Status: **PROVED exact identity.**
This note checks the hypothesis needed to transport A02's reciprocal
switching formula into A01's rich triple fans.

Take a genuine root-pair rectangle with outer pair vertices
\[
U_0,U_1
\]
and inner pair vertices
\[
V_0,V_1.
\]
Write
\[
t_{ij}=T(U_i)-T(V_j).
\]
Put
\[
t=t_{00},
\qquad
\alpha=T(U_1)-T(U_0),
\qquad
\beta=T(V_1)-T(V_0).
\]
Then
\[
t_{10}=t+\alpha,\qquad
t_{01}=t-\beta,\qquad
t_{11}=t+\alpha-\beta.
\tag{1}
\]

For the ordinary and square defects use the same row/column increments as
A02:
\[
h_{00}=h,\qquad
h_{10}=h+a,\qquad
h_{01}=h+b,\qquad
h_{11}=h+a+b,
\]
\[
q_{00}=q,\qquad
q_{10}=q+c,\qquad
q_{01}=q+d,\qquad
q_{11}=q+c+d.
\]

For the pure cubic,
\[
12R_{ij}=h_{ij}^4+3q_{ij}^2-4h_{ij}t_{ij}.
\]

A direct mixed finite difference gives
\[
\boxed{
6\Delta_\square R
=
abK(h,a,b)
+
2a\beta
-
2b\alpha
+
3cd,
}
\tag{2}
\]
where
\[
K(h,a,b)
=
6h^2+6h(a+b)+2a^2+3ab+2b^2.
\tag{3}
\]

This is the correct arbitrary-level rectangle identity.

## 1. Recovery formulas

If a good prime \(p\nmid2a\),
\[
\boxed{
\beta
\equiv
\bigl(
6\Delta_\square R-abK+2b\alpha-3cd
\bigr)(2a)^{-1}
\pmod p.
}
\tag{4}
\]

If instead \(p\nmid2b\),
\[
\boxed{
\alpha
\equiv
\bigl(
abK+2a\beta+3cd-6\Delta_\square R
\bigr)(2b)^{-1}
\pmod p.
}
\tag{5}
\]

Thus a real reciprocal variable survives without a same-level condition,
but the denominator is one **one-sided physical sum increment** \(a\) or
\(b\).

## 2. Why A02's balanced denominator is special

The two diagonal records are on the same exact scalar level precisely when
\[
t_{00}=t_{11}
\iff
\alpha=\beta.
\tag{6}
\]
Writing their common switch as \(\Delta=\alpha=\beta\), (2) becomes
\[
6\Delta_\square R
=
abK+2\Delta(a-b)+3cd,
\]
which is exactly A02's identity.

Only in this special situation do the two linear score terms combine into
the balanced denominator
\[
a-b.
\]

A rich triple fan by itself fixes outer vertices \(U_i\) and varies one
common inner vertex \(V\).  It supplies no automatic second inner vertex
\(V'\) with
\[
T(V')-T(V)=T(U_j)-T(U_i).
\]
Therefore the same-level hypothesis cannot be imported for free into the
rich-fan theorem.

## 3. Consequence for a Kloosterman-fraction adaptation

The arbitrary-level formula still has a genuine inverse.

For a fixed outer pair \(U_0,U_1\), the outer increment \(a\) and score
increment \(\alpha\) are fixed, while \(\beta,b,c,d,\Delta_\square R\)
vary with an inner pair-pair.  Formula (4) then has phase shape
\[
e_p\!\left(
\theta\,N(V_0,V_1)\,\overline a
\right),
\tag{7}
\]
but \(a\) is fixed inside one fan.  This is not a balanced bilinear
Kloosterman fraction.

Formula (5) has the variable inverse
\[
\overline b\pmod p,
\]
but the left side \(\alpha\) is fixed, and the numerator is jointly coupled
to the same inner pair-pair.  Again it is not yet a product-coefficient
Pascadi form.

Thus the rich triple-prime theorem does not automatically create the
balanced \((m,n)\) Kloosterman-fraction variables needed by Pascadi's
bilinear theorem.

## 4. The exact structural split still available

For one fixed rich outer pair with nonzero
\[
\alpha=T(U_1)-T(U_0),
\]
there are two possibilities.

### Translation-rich inner score set

Many ordered common-neighbor pairs satisfy
\[
\beta=\alpha.
\]
Then A02's balanced same-level identity is genuinely available on a large
subfamily, and \(a-b\) is a variable inverse at the physical scale \(M\).

### Translation-poor inner score set

Only a small fraction satisfy \(\beta=\alpha\).
Then the rich fan has already dispersed in the exact inner pair-score
translation coordinate, and one should exploit that dispersion rather than
force the same-level identity.

This is a real dichotomy; neither branch may be assumed.

## 5. Next

Quantify the two branches on the common-neighbor pair-score set
\[
\mathcal T_{\mathbf U}
=
\{T(V):V\in N(U_0)\cap N(U_1)\cap N(U_2)\}.
\]

The map \(V\mapsto T(V)\) has subpower exact fibres by the positive cubic
two-sum theorem, so
\[
|\mathcal T_{\mathbf U}|=n^{2-o(1)}.
\]

The next question is whether a popular fixed translation
\[
|\mathcal T_{\mathbf U}\cap(\mathcal T_{\mathbf U}-\alpha)|
\]
can be large enough to feed the same-level Kloosterman theorem.  If it is
small for every outer score difference \(\alpha\), that itself is a strong
exact translation-dispersion statement.

No Pascadi theorem is invoked until this dichotomy is quantified.
