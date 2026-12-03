# C01 checkpoint — full same-character ratio fibre on one \((C,s_1)\) target block

**Status: PROVED literal multiplicative-character \(TT^*\) local theorem. Scalar eighth remains OPEN at cross-block/source synthesis.**

The previous checkpoint
\`c01-fixed-score-normalized-row-affine-line-no-go.md\`
treated only the ratio value \(1\):
\[
W_\square(q_0,d)=W_\square(q_1,d).
\]

The actual one-character \(TT^*\) expansion needs the full level-set problem
\[
\boxed{
W_\square(q_0,d)
=
\lambda\,W_\square(q_1,d),
\qquad
\lambda\in\mathbf F_p^\times.
}
\tag{1}
\]

This checkpoint proves a uniform absolute fibre bound for every \(\lambda\)
on one deterministic target block
\[
(C_d,s_1(d))=(D,\sigma),\qquad \sigma\ne0.
\]

For two distinct source potential points the geometric residue fibre has
size at most \(72\).  The value \(\lambda=1\) in fact has the sharper bound
\(36\) from the preceding affine-line checkpoint.

Thus:
\[
\boxed{
q_0,q_1,\ D,\sigma,\lambda
\text{ fixed},\quad
P(q_0)\ne P(q_1)
\Longrightarrow
\#\{d\}\le72M^{o(1)}
}
\tag{2}
\]
physically, on the live nonzero-product chart.

No second character and no two-independent-label fiction is used.

---

## 1. Fixed target block

Use
\[
P_\kappa(X)=X^3+\kappa X.
\]

A target record
\[
d=((u,v),(u',v'))
\]
in the block
\[
C_d=D,\qquad s_1(d)=\sigma\ne0
\]
satisfies
\[
P_\kappa(u)+P_\kappa(v')=D,
\tag{3}
\]
\[
P_\kappa(u)-P_\kappa(v)
-P_\kappa(u')+P_\kappa(v')=0,
\tag{4}
\]
\[
u'^2+u'v'+v'^2+\kappa
-\sigma(u'-v')=0.
\tag{5}
\]

Put
\[
A=u^2+(v')^2,
\qquad
B=v^2+(u')^2.
\tag{6}
\]

For a source potential point
\[
P_i=(A_i,B_i)
\]
the native product is, up to the fixed repository sign,
\[
W_i(d)=-(A-A_i)(B-B_i).
\tag{7}
\]

---

## 2. Every infinity branch has genuine quadratic poles in both \(A\) and \(B\)

The preceding checkpoint gives the full infinity expansion.

Let
\[
t=u'-v',\qquad
m=\frac{u'+v'}2.
\]
Then
\[
m=\eta t+\frac{\sigma}{6\eta}+O(t^{-1}),
\qquad
12\eta^2+1=0.
\tag{8}
\]

Write
\[
a=\eta-\frac12,\qquad
b=\eta+\frac12.
\]

For suitable roots
\[
\rho^3=-1,\qquad \omega^3=1,
\]
one has
\[
u=\rho a\,t+O(1),
\qquad
v=\omega\rho a\,t+O(1),
\tag{9}
\]
\[
v'=a\,t+O(1),
\qquad
u'=b\,t+O(1).
\tag{10}
\]

Hence
\[
A=A_2t^2+O(t),
\qquad
A_2=a^2(\rho^2+1),
\tag{11}
\]
and
\[
B=B_2t^2+O(t),
\qquad
B_2=\omega^2\rho^2a^2+b^2.
\tag{12}
\]

The previous checkpoint already proved
\[
A_2\ne0.
\]

We now prove
\[
\boxed{B_2\ne0}
\tag{13}
\]
on every branch in odd characteristic.

Put
\[
z=\omega\rho.
\]
Then
\[
z^3=-1
\tag{14}
\]
and
\[
B_2=0
\]
would give
\[
z^2a^2+b^2=0.
\tag{15}
\]

Eliminate \(\eta\) from
\[
12\eta^2+1=0
\]
and (15).  Since
\[
a=\eta-\frac12,\qquad b=\eta+\frac12,
\]
the exact resultant is
\[
\boxed{
\operatorname{Res}_\eta
\left(
12\eta^2+1,\,
z^2(\eta-\tfrac12)^2+(\eta+\tfrac12)^2
\right)
=
16(z^4-z^2+1).
}
\tag{16}
\]

But
\[
\boxed{
\operatorname{Res}_z
(z^3+1,\ z^4-z^2+1)
=
2^{14}.
}
\tag{17}
\]

Therefore in every odd characteristic the two equations
\[
z^3=-1,\qquad z^4-z^2+1=0
\]
have no common root.

So (15) is impossible, proving (13).

Consequently:
\[
\boxed{
A\text{ and }B
\text{ both have genuine pole order }2
\text{ on every infinity branch.}
}
\tag{18}
\]

---

## 3. Ratio value \(\lambda\ne1\)

The level-set equation (1) is
\[
(A-A_0)(B-B_0)
-
\lambda(A-A_1)(B-B_1)
=0.
\tag{19}
\]

If
\[
\lambda\ne1,
\]
its highest-degree term in the potential variables is
\[
(1-\lambda)AB.
\tag{20}
\]

Along any infinity branch, by (18),
\[
AB
=
A_2B_2\,t^4+O(t^3)
\]
with
\[
A_2B_2\ne0.
\]

Hence the left side of (19) has leading coefficient
\[
\boxed{
(1-\lambda)A_2B_2\ne0.
}
\tag{21}
\]

Therefore no formal branch at infinity of the fixed-\((D,\sigma)\) target
curve can satisfy (19) identically.

Every positive-dimensional affine common component would have projective
closure meeting infinity, so:

\[
\boxed{
\lambda\ne1
\Longrightarrow
\text{no positive-dimensional common component.}
}
\tag{22}
\]

---

## 4. Ratio value \(\lambda=1\)

When
\[
\lambda=1,
\]
the \(AB\) term cancels and (19) becomes the affine potential line
\[
A(B_1-B_0)
+
B(A_1-A_0)
+
A_0B_0-A_1B_1
=0.
\tag{23}
\]

If
\[
P_0\ne P_1,
\]
this is a genuine line.

The preceding checkpoint proves that **no affine potential line** is a
component of the fixed-\((D,\sigma)\) target curve.

Hence
\[
\boxed{
\lambda=1,\ P_0\ne P_1
\Longrightarrow
\text{no positive-dimensional common component.}
}
\tag{24}
\]

---

## 5. Bézout bounds

The fixed target equations have degrees
\[
3,\ 3,\ 2.
\]

For
\[
\lambda\ne1,
\]
equation (19) is degree \(4\) in the physical root variables, so
\[
\boxed{
\#\{d\}
\le
3\cdot3\cdot2\cdot4
=
72
}
\tag{25}
\]
geometrically.

For
\[
\lambda=1,
\]
equation (23) is degree \(2\) in the roots, giving
\[
\boxed{
\#\{d\}
\le
3\cdot3\cdot2\cdot2
=
36.
}
\tag{26}
\]

At physical lift resolution both remain
\[
M^{o(1)}.
\]

Every endpoint-disjoint, exact-level, row, code, lift and role restriction
only thins the fibre.

---

## 6. Equal source potential points

If
\[
P_0=P_1,
\]
then
\[
W_0(d)=W_1(d)
\]
identically.

Thus:

- for \(\lambda\ne1\), the live nonzero-product sector has no solutions;
- for \(\lambda=1\), the ratio condition gives no target restriction.

This is exactly the explicit same-potential source diagonal already isolated
in the repository.  Its same-phase and off-phase pieces have separate
target-scale treatments.

No claim is made here that the equal-potential diagonal is controlled by the
new ratio-fibre theorem.

---

## 7. Weighted target consequence on one deterministic block

Every physical target atom satisfies
\[
b_d\le n^{-2+o(1)}.
\]

Therefore for distinct source potentials,
\[
\boxed{
\sup_{\lambda\in\mathbf F_p^\times}
\sum_{\substack{
d:\ C_d=D,\ s_1(d)=\sigma,\\
W_0(d)=\lambda W_1(d)
}}
b_d
\le
n^{-2+o(1)}.
}
\tag{27}
\]

This is the exact level-set estimate required by one multiplicative
character in a \(TT^*\) expansion.

It is stronger in typing than fixing two independent recoupled labels:
character orthogonality produces one ratio \(\lambda\), and (27) controls
that literal relation.

---

## 8. Operator interpretation

For fixed sources \(q_0,q_1\), define on one target block
\[
R_{q_0,q_1}(d)
=
\frac{W_\square(q_0,d)}
{W_\square(q_1,d)}
\in\mathbf F_p^\times.
\]

Equation (27) says that the pushforward of the physical target mass under
\(R_{q_0,q_1}\) has atom cap
\[
n^{-2+o(1)}
\]
uniformly in the ratio value.

Hence the same one-character average has blockwise collision energy
\[
\sum_\lambda
\left(
\sum_{d:R(d)=\lambda}b_d
\right)^2
\le
n^{-2+o(1)}
\sum_d b_d.
\tag{28}
\]

No second use of character orthogonality occurs.

This is the correctly typed \(TT^*\) local input for the recoupled forward
Bessel family.

---

## 9. Successor

The remaining issue is no longer any ratio fibre inside a deterministic
\((C_d,s_1)\) block.

It is the **coherent synthesis of different target blocks** before the
same-character source Gram is squared.

A valid next step must either:

1. show that the source Gram sees these blocks through an already-unitary
   physical coordinate;
2. prove cross-block almost orthogonality from the exact cubic geometry; or
3. construct a sharp cross-block coherence model, terminating this route.

Do not return to another fixed-\(\lambda\) or fixed-\(s_1\) fibre theorem.
