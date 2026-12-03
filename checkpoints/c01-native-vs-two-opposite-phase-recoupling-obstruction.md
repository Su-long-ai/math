# C01 checkpoint — native A01 product character is not a vertex-gauge copy of the two-opposite first-B09 phase product

**Status: CORRECTED / PROVED exact typing obstruction by a fully generic finite-field witness. Scalar eighth remains OPEN.**

**Correction record.** The first version of this checkpoint accidentally computed
\(W_\square\) from the *cross-switched A02 pair vertices* rather than from
A01's actual single-record three-code.  That was a pairing error.  The
strategic conclusion survives, but the formula and finite witness below are
the corrected ones.  The regression file was corrected in the same commit.

The exact question is:

> Is A01's native product
> \[
> W_\square(q,d)
> =-(A_d-A_q)(B_d-B_q)
> \]
> equal to the product of the two opposite first-B09 phases
> \[
> \lambda_+(q,d)\lambda_-(q,d)
> \]
> up to a separable nonzero factor \(F(q)G(d)\) attached to the two
> original record vertices?

If yes, the already-proved same-character two-axis forward Bessel theorem
would apply directly to the centered native variance.

The answer is **NO**.

There is no identity
\[
\boxed{
W_\square(q,d)
=
F(q)G(d)\lambda_+(q,d)\lambda_-(q,d)
}
\tag{1}
\]
on the generic eight-root chart.

Equivalently,
\[
\boxed{
\mathfrak R(q,d)
:=
\frac{W_\square(q,d)}
{\lambda_+(q,d)\lambda_-(q,d)}
}
\tag{2}
\]
is a genuine edge-attached **recoupling scalar**, not a removable vertex
gauge.

---

## 1. Correct native A01 coordinates

Work with the depressed cubic
\[
P(X)=X^3+X
\]
over \(\mathbf F_{23}\), and put
\[
\phi(z)=3z^2.
\]

Write one original conditional record as
\[
q=((x,y),(x',y'))
\]
with the two chords in the same nonzero first-prime row
\[
P(x)-P(y)=P(x')-P(y')=g.
\]

Under A01's standard four-root ordering
\[
(x,y,z,w)=(x,y,x',y'),
\]
the genuine three-code is
\[
\boxed{
C_q=P(x)+P(y')=P(y)+P(x'),
}
\tag{3}
\]
\[
\boxed{
A_q=\phi(x)+\phi(y'),
\qquad
B_q=\phi(y)+\phi(x').
}
\tag{4}
\]

For a target record
\[
d=((u,v),(u',v'))
\]
in row \(h\),
\[
A_d=\phi(u)+\phi(v'),
\qquad
B_d=\phi(v)+\phi(u').
\tag{5}
\]

Hence the exact native A01 product label is
\[
\boxed{
W_\square(q,d)
=
-\Delta A\,\Delta B,
}
\tag{6}
\]
where
\[
\Delta A
=
\phi(u)+\phi(v')-\phi(x)-\phi(y'),
\tag{7}
\]
\[
\Delta B
=
\phi(v)+\phi(u')-\phi(y)-\phi(x').
\tag{8}
\]

These are the \(\Delta A,\Delta B\) entering the exact nonprincipal
variance identity
\[
\mathcal Q_{\rm np}
=
\frac1{p-1}
\sum_{\chi\ne1,\tau}
\left|
\sum_c\chi(c)N_{\tau,c}
\right|^2.
\]

They must not be replaced by the potentials of the cross-switched A02
pairing.

---

## 2. The two opposite first-B09 phases

Put
\[
j_0=x-y,\qquad j_1=x'-y',
\]
\[
k_0=u-v,\qquad k_1=u'-v'.
\]

C05 proves
\[
\boxed{
\lambda_+
=
\frac{j_0}{k_0}\frac hg-\frac{k_0}{j_0},
}
\tag{9}
\]
and, on the opposite transition,
\[
\boxed{
\lambda_-
=
\frac{k_1}{j_1}\frac gh-\frac{j_1}{k_1}.
}
\tag{10}
\]

Equivalently, with vertex-attached normalized ratios
\[
r_i=\frac g{j_i^2},
\qquad
s_i=\frac h{k_i^2},
\]
\[
\boxed{
\lambda_+\lambda_-
=
F_0(q)G_0(d)
(s_0-r_0)(r_1-s_1),
}
\tag{11}
\]
where
\[
F_0(q)=\frac{j_1}{j_0r_0},
\qquad
G_0(d)=\frac{k_0}{k_1s_1}.
\tag{12}
\]

---

## 3. A fully generic \(2\times2\) physical witness

Take the source records
\[
q_1:
\quad
g=6,\qquad
((x,y),(x',y'))=((14,12),(17,9)),
\tag{13}
\]
\[
q_2:
\quad
g=5,\qquad
((x,y),(x',y'))=((5,2),(14,20)),
\tag{14}
\]
and the target records
\[
d_1:
\quad
h=1,\qquad
((u,v),(u',v'))=((13,19),(15,18)),
\tag{15}
\]
\[
d_2:
\quad
h=17,\qquad
((u,v),(u',v'))=((3,21),(4,7)).
\tag{16}
\]

For each of the four pairs \((q_i,d_j)\):

- all eight physical roots are distinct;
- \(g,h,j_0,j_1,k_0,k_1\) are nonzero;
- \(\lambda_+,\lambda_-\ne0\);
- \(\Delta A,\Delta B,W_\square\ne0\).

The exact values in \(\mathbf F_{23}\) are
\[
\begin{array}{c|cc|cc|c|c}
(i,j)
&\lambda_+&\lambda_-
&\Delta A&\Delta B
&W_\square
&\mathfrak R
\\ \hline
(1,1)&17&10&4&22&4&3\\
(1,2)&4&4&10&3&16&1\\
(2,1)&18&12&20&8&1&18\\
(2,2)&20&11&3&12&10&22
\end{array}
\tag{17}
\]

If (1) held, the quotient matrix
\[
\bigl(\mathfrak R(q_i,d_j)\bigr)_{i,j}
\]
would be multiplicatively rank one:
\[
\mathfrak R(q_1,d_1)\mathfrak R(q_2,d_2)
=
\mathfrak R(q_1,d_2)\mathfrak R(q_2,d_1).
\tag{18}
\]

But
\[
3\cdot22\equiv20\pmod{23},
\]
while
\[
1\cdot18\equiv18\pmod{23}.
\]
Therefore
\[
\boxed{20\ne18\pmod{23}.}
\tag{19}
\]

This disproves (1).

---

## 4. Structural meaning

The two quantities use different pairings of the same eight roots.

A01's native three-code is attached to each **original record vertex**
through
\[
(x,y')\ \text{and}\ (y,x')
\]
on the source, and analogously on the target.

The two opposite first-B09 phases instead compare the two original chord
axes
\[
(x,y)\leftrightarrow(u,v),
\qquad
(u',v')\leftrightarrow(x',y').
\]

Thus passing from \(W_\square\) to
\(\lambda_+\lambda_-\) is a nontrivial recoupling of the eight-root tensor.
It is not diagonal conjugation.

This does not contradict the earlier statement that the native product
Mellin character and the A03/B09 character are the **same character
variable**.  It only refutes the stronger shortcut that its argument is the
product of the two opposite *first-phase arguments* up to vertex units.

---

## 5. Correct middle kernel

From (11),
\[
W_\square
=
F_0(q)G_0(d)
(s_0-r_0)(r_1-s_1)\mathfrak R(q,d).
\tag{20}
\]

Hence, for the one genuine nonprincipal character,
\[
\boxed{
\chi(W_\square)
=
\chi(F_0(q))\chi(G_0(d))
\chi(s_0-r_0)\chi(r_1-s_1)
\chi(\mathfrak R(q,d)).
}
\tag{21}
\]

The first two factors are removable vertex gauges.  The true nonseparable
middle kernel is
\[
\boxed{
K_\chi(q,d)
=
\chi(s_0-r_0)
\chi(r_1-s_1)
\chi(\mathfrak R(q,d)).
}
\tag{22}
\]

Therefore the existing same-character two-axis forward Bessel theorem does
**not** by itself bound the native centered variance.

---

## 6. A useful simplification of the recoupled label

For the forward Bessel proof, fix the source \(q\) and retain the target
vertex coordinate
\[
s_1(d)=\sigma.
\]

On the live block
\[
r_1(q)-\sigma\ne0.
\]

Define
\[
L_q(d)
=
(s_0(d)-r_0(q))\mathfrak R(q,d).
\tag{23}
\]

Using (11)--(12), the \(s_0-r_0\) factor cancels:
\[
\boxed{
L_q(d)
=
\frac{
W_\square(q,d)\,
j_0r_0\,k_1s_1
}{
j_1k_0\,(r_1-s_1)
}.
}
\tag{24}
\]

Thus, for fixed \(q\) and fixed \(s_1=\sigma\),
\[
\boxed{
L_q(d)
=
\mathrm{const}_{q,\sigma}\,
W_\square(q,d)\,
\frac{k_1}{k_0}.
}
\tag{25}
\]

This is the exact scalar that replaces the false separable shortcut.

---

## 7. Correct successor

The additive \(\gamma\)-Parseval in the native variance already keeps the
score difference
\[
\tau=C_d-C_q
\]
orthogonal.  Therefore, after \(q\) and \(\tau\) are fixed, the target
three-code score
\[
C_d=C_q+\tau
\]
is fixed **without any new copy map**.

The next local target should therefore retain this existing vertex
coordinate and prove a fibre/mass bound for
\[
\boxed{
(q,\ C_d,\ s_1(d),\ L_q(d)).
}
\tag{26}
\]

This is stronger and better typed than fixing only \((q,s_1,L)\).

A sufficient forward estimate is
\[
\boxed{
\sup_{q,D,\sigma,\rho}
\sum_{\substack{
d:\ C_d=D,\ s_1(d)=\sigma,\\
L_q(d)=\rho
}}
b_d
\le n^{-1+o(1)}.
}
\tag{27}
\]

If the physical fibre in (26) is \(M^{o(1)}\), (27) follows immediately
from the atom bound \(b_d\le n^{-2}\), with room to spare.

If a positive-dimensional component survives, it is the genuine
recoupling resonance that must be classified next.

No global STATUS.md / HANDOFF.md edit is made.
