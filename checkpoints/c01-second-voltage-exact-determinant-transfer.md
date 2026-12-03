# C01 checkpoint — the m=5 second voltage is a bounded transfer of the existing exact Type-II determinant

**Status: PROVED exact local bridge. The second additive B04 voltage is not a new independent physical edge label once the existing exact determinant is retained. Scalar eighth remains OPEN because this is a deterministic/conflict transfer, not a new Fourier projector.**

The preceding C01 no-go shows that the second additive B04 edge voltage is
**not** determined by the currently retained spectral state
\[
(\text{source},t,\zeta,\nu),
\]
where \(t\) is the exact crossed level, \(\zeta\) the first multilevel
voltage, and \(\nu=\lambda/\mu\) the genuine B09 quotient holonomy.

The missing reflection sheet is nevertheless already visible to an
existing **exact physical colour**: A01/A05's Type-II determinant
\[
\Omega=jq'-rq.
\]

More precisely, fix one clean source chord
\[
(A,B),
\qquad
j=A-B\ne0,
\qquad
q=P[A,B],
\]
one exact nonzero edge level \(t\), and one first-voltage value
\[
\zeta=t\,\frac{r}{j-r},
\qquad
r=C-D.
\]

Then:

1. \((j,t,\zeta)\) determines the target gap \(r\) exactly;
2. \((j,q,r,\Omega)\) determines the target divided difference \(q'=P[C,D]\) exactly;
3. for a cubic, fixed \((r,q')\) leaves at most two target sums
   \[
   S=C+D;
   \]
4. the normalized second edge voltage
   \[
   \vartheta_2
   =
   \frac{jr\bigl((A+B)-(C+D)\bigr)}{(j-r)^3}
   \]
   is affine in \(S\).

Therefore
\[
\boxed{
(A,B),\,t,\,\zeta,\,\Omega
\Longrightarrow
\#\{\vartheta_2\}\le2.
}
\tag{1}
\]

Conversely, once \((A,B),t,\zeta\) are fixed, \(\vartheta_2\) determines
\(S\), hence \(q'\), hence \(\Omega\) **uniquely**:
\[
\boxed{
(A,B),\,t,\,\zeta,\,\vartheta_2
\Longrightarrow
\Omega.
}
\tag{2}
\]

On the standard positive monotone tail, or after depressing the cubic and
fixing the positive target-sum branch, the quadratic ambiguity in (1)
disappears and the two labels are equivalent:
\[
\boxed{
(A,B),t,\zeta:
\qquad
\Omega
\longleftrightarrow
\vartheta_2.
}
\tag{3}
\]

Thus the \(m=5\) return coordinate does not require a new **edge**
conflict colour.  It is a bounded-degree transfer of the exact determinant
already retained/rainbow in the A05/C01 theta palette.

This does **not** make \(\vartheta_2\) an existing additive spectral
frequency: the determinant is a deterministic physical colour, not a
Fourier variable in the current scalar operator.  The return-Sidon
\(m=5\) fourth moment still cannot count a new \(1/p\) normalization.

---

## 1. Cubic divided difference in sum-gap coordinates

Let
\[
P(X)=aX^3+bX^2+cX+d,
\qquad a\ne0.
\]

For the target chord \((C,D)\), put
\[
S=C+D,
\qquad
r=C-D.
\]

The divided difference is
\[
q'=P[C,D]
=
a(C^2+CD+D^2)+b(C+D)+c.
\]

Since
\[
C^2+CD+D^2
=
\frac{3S^2+r^2}{4},
\]
we have
\[
\boxed{
q'
=
\frac a4(3S^2+r^2)+bS+c.
}
\tag{4}
\]

Thus for fixed \(r,q'\), the target sum satisfies the quadratic
\[
\boxed{
3aS^2+4bS+(ar^2+4c-4q')=0.
}
\tag{5}
\]

Hence there are at most two algebraic target sums.

On a sufficiently large positive tail,
\[
\frac{d}{dS}
\left[
\frac a4(3S^2+r^2)+bS+c
\right]
=
\frac{3a}{2}S+b
\]
has fixed nonzero sign, so (4) is injective in the physical target sum.

For the depressed cubic \(b=0\), positivity already distinguishes the two
algebraic signs of \(S\).

---

## 2. First voltage recovers the target gap

The normalized first all-unity edge voltage is
\[
\zeta
=
t\,\frac r{j-r}.
\tag{6}
\]

Rearranging,
\[
\zeta(j-r)=tr,
\]
so
\[
\boxed{
r=\frac{\zeta j}{t+\zeta}.
}
\tag{7}
\]

The denominator cannot vanish on the clean nonzero-level chord chart.
Indeed \(t+\zeta=0\) would give
\[
\frac r{j-r}=-1,
\]
hence \(j=0\), contrary to cleanliness.

Thus the target gap is uniquely recovered.

If one uses the scale-free first voltage
\[
v_1=r/(j-r),
\]
then equivalently
\[
r=\frac{v_1j}{1+v_1}.
\]

---

## 3. Exact determinant recovers the target divided difference

The exact Type-II determinant of the source and target chords is
\[
\boxed{
\Omega=jq'-rq.
}
\tag{8}
\]

The source data fix \(j,q\), and Section 2 fixes \(r\).  Hence
\[
\boxed{
q'=\frac{\Omega+rq}{j}.
}
\tag{9}
\]

No reduction modulo \(p\) is used here.

Substituting (9) into (5) leaves at most two possible target sums \(S\).

---

## 4. The second voltage is affine in the target sum

The second additive all-unity edge voltage from the \(W^{-5}\) coefficient
is
\[
\boxed{
\vartheta_2
=
\frac{
jr(A+B-C-D)
}{
(j-r)^3
}.
}
\tag{10}
\]

Write
\[
S_0=A+B.
\]
Then
\[
\boxed{
\vartheta_2
=
\frac{jr}{(j-r)^3}(S_0-S).
}
\tag{11}
\]

On the clean chart
\[
jr(j-r)\ne0,
\]
so (11) is a nonconstant affine function of \(S\).

Combining Sections 1--3 proves (1).

Conversely,
\[
\boxed{
S
=
S_0
-
\vartheta_2
\frac{(j-r)^3}{jr}.
}
\tag{12}
\]
Then (4) determines \(q'\), and (8) determines \(\Omega\).
This proves (2).

---

## 5. The previous reflection counterexample is exactly resolved by the integer determinant

Use the clean fixture from the preceding m=5 no-go:
\[
P(X)=X^3+X,
\qquad
(A,B)=(0,1),
\]
and
\[
(C_+,D_+)=(2,13),
\qquad
(C_-,D_-)=(34,45).
\]

Both targets have, modulo \(p=47\),

- the same target gap;
- the same exact crossed level modulo the chosen first prime;
- the same first voltage;
- the same B09 quotient holonomy.

Their target divided differences as **integers** are
\[
q'_+=2^2+2\cdot13+13^2+1=200,
\]
\[
q'_-=34^2+34\cdot45+45^2+1=4712.
\]

The source data are
\[
j=-1,\qquad q=2,\qquad r=-11.
\]

Hence their exact determinants are
\[
\boxed{
\Omega_+
=
jq'_+-rq
=
-178,
}
\]
\[
\boxed{
\Omega_-
=
jq'_- - rq
=
-4690.
}
\tag{13}
\]

They are distinct, although
\[
\Omega_+\equiv\Omega_-\equiv10\pmod{47}.
\]

Thus the previous reflection sheet is invisible to the determinant
**residue**, but is separated by the exact integer determinant already used
in the A05/C01 palette.

The corresponding second voltages are different, exactly as predicted by
(1)--(3).

---

## 6. Interface with the hard-level theta

The existing hard-level short-theta construction retains exact physical
determinant/cofactor information:

- A05's palette includes the Type-II determinant;
- C01's canonical-lift bridge shows the exact determinant participates in
  recovery of the full canonical lift label;
- the cycle carrier may be thinned to make the exact determinant globally
  rainbow at only subpower cost.

Therefore the \(m=5\) second voltage may be treated as a bounded-degree
**derived conflict colour** of already-retained edge data once
\[
(\text{source chord},t,\zeta,\Omega)
\]
are present.

This repairs the exact reflection ambiguity exposed by the
\((t,\zeta,\nu)\) no-go without manufacturing a new spectral coordinate.

What remains at path level is not a local-edge ambiguity:
\[
\mathcal V_2(\mathcal P)
=
\sum_e\varepsilon_e\vartheta_2(e)
\]
can still have cancellations across different exact determinant colours.

Thus the remaining \(m=5\) problem is a **cycle/path aggregation theorem**
for an additive sum of bounded transfers of the existing determinant
palette, not another one-edge fibre theorem.

---

## 7. Exact successor

Do not reopen the question whether one edge's \(V_2\) is physically
encoded: it is, up to a bounded quadratic branch, by the existing exact
determinant.

The next useful theorem should act on the whole common-boundary arm:

1. combine the return-Sidon condition on
   \[
   \Delta\mathcal V_2
   \]
   with the exact determinant-rainbow edge palette; or
2. use the canonical-lift/determinant cycle relation
   \[
   \sum_e\varepsilon_e D_e/\lambda_e=0
   \]
   to show that a polynomial family of distinct \(\mathcal V_2\)-returns
   cannot remain coherent while all determinant colours are root-private.

A fixed-\(\vartheta_2\) edge fibre or another spectral projector is no
longer the right target.

No global STATUS.md or HANDOFF.md edit is made.
