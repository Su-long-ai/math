# C04 checkpoint 07 — global divisor-thin fibre for the canonical single full label

**Status.** PROVED arithmetic theorem on the cleaned p-unit branch.  
This supplies a deterministic **single** B03 full label which is coarse enough to allow the projected defect \(h\) to vary, while its global physical fibre at fixed \((p,t)\) is \(M^{o(1)}\) whenever it can participate in an \(h\ne h'\) off-diagonal.

It does **not** by itself prove that the full C01/C02 residual is a sum of same-label codegrees; the reverse charging/representation map remains an interface obligation.

## 1. General cubic notation

Let
\[
P(X)=A X^3+B X^2+C X+D,
\qquad A\ne0.
\]
For a chord \((x,y)\), put
\[
j=x-y,\qquad S=x+y,
\]
and its divided difference
\[
q=P[x,y]
=
A(x^2+xy+y^2)+B(x+y)+C.
\]
Since
\[
x^2+xy+y^2=\frac{3S^2+j^2}{4},
\]
we have
\[
\boxed{
q=\frac A4(3S^2+j^2)+BS+C.
}
\tag{1}
\]

Take one four-root transition with second chord gap \(j'\) and cofactor \(q'\). Let
\[
t=jq-j'q'
\]
and fix a good first prime
\[
p\mid t,\qquad t\ne0,\qquad p\nmid j'.
\]

Choose the canonical residue
\[
a\in\{1,\ldots,p-1\},
\qquad
j\equiv a j'\pmod p.
\]
Use only the **first** canonical direction
\[
(1,a)
\]
and define the full label
\[
\boxed{
\sigma=(a,U,V),
}
\]
where
\[
j-a j'=pU,
\qquad
q'-a q=pV.
\tag{2}
\]

Unlike the two-representative code of checkpoint 04, this single label does **not** determine \(j,j'\) separately and therefore can occur at several projected defects.

Put
\[
T=t/p.
\]

## 2. Exact carry equation

Substitute (2):
\[
\begin{aligned}
t
&=(a j'+pU)q-j'(a q+pV)\\
&=p(Uq-j'V).
\end{aligned}
\]
Thus
\[
\boxed{
T=Uq-j'V.
}
\tag{3}
\]

This is B01's exact two-lift identity specialized to the deterministic canonical direction.

## 3. The only states that can connect two different projected defects have \(a\ne1\) and \(U\ne0\)

The C02 ordinary projected defect is
\[
h=j-j'.
\]
By (2),
\[
\boxed{
h=(a-1)j'+pU.
}
\tag{4}
\]

### Case \(a=1\)

Then
\[
h=pU
\]
is fixed by the state. Hence one \(a=1\) state cannot occur at two different \(h\)'s.

### Case \(U=0\)

Because \(T\ne0\), equation (3) forces
\[
V\ne0,\qquad
j'=-T/V.
\]
Then (4) gives
\[
h=-(a-1)T/V,
\]
again fixed by the state.

Therefore:

\[
\boxed{
\text{if one fixed canonical state occurs at }h\ne h',
\text{ then }a\ne1,\ U\ne0.
}
\tag{5}
\]

The finite split slope \(a=1\) and the \(U=0\) lane are automatically diagonal for this same-\(D\) projected-codegree problem; they require no global fibre estimate here.

## 4. For \(U\ne0\), one fixed state reduces to a positive-definite norm equation

Write
\[
s=j'.
\]
Equation (3) gives
\[
\boxed{
q=\frac{T+sV}{U}.
}
\tag{6}
\]
Equation (2) gives
\[
j=as+pU.
\tag{7}
\]

Insert (6)--(7) into the cubic chord identity (1):
\[
\frac{T+sV}{U}
=
\frac A4\bigl(3S^2+(as+pU)^2\bigr)+BS+C.
\]
After multiplying by \(4U\),
\[
A U a^2s^2
+
(2AapU^2-4V)s
+
3AU S^2
+
4BU S
+
(Ap^2U^3+4CU-4T)
=0.
\tag{8}
\]

Set
\[
A_s=AUa^2,
\qquad
B_s=2AapU^2-4V,
\]
\[
A_S=3AU,
\qquad
B_S=4BU,
\]
\[
C_0=Ap^2U^3+4CU-4T.
\]
Then (8) is
\[
A_s s^2+B_s s+A_S S^2+B_S S+C_0=0.
\tag{9}
\]

Complete both squares. Define
\[
X=2A_s s+B_s,
\qquad
Y=a(2A_S S+B_S).
\tag{10}
\]
A direct expansion gives
\[
\boxed{
Y^2+3X^2=N_\sigma,
}
\tag{11}
\]
where
\[
\boxed{
N_\sigma
=
3B_s^2+a^2B_S^2-12AUa^2C_0.
}
\tag{12}
\]

All quantities are exact integers.

## 5. Divisor-thin global fibre

For \(N_\sigma\ne0\), the classical representation bound for the norm form
\[
Y^2+3X^2=N_\sigma
\]
gives
\[
r_{x^2+3y^2}(N_\sigma)
\ll_\varepsilon |N_\sigma|^\varepsilon.
\tag{13}
\]
Equivalently one may bound by a constant multiple of \(\tau(|N_\sigma|)\).

If
\[
N_\sigma=0,
\]
positive definiteness forces
\[
X=Y=0,
\]
so there is at most one \((s,S)\).

The physical parameters \(p,a,U,V,T\) have polynomial height in \(M\), hence
\[
|N_\sigma|=M^{O_P(1)}.
\]
Therefore in all cases
\[
\boxed{
\#\{(s,S)\text{ compatible with fixed }(p,t,\sigma)\}
\le M^{o(1)}.
}
\tag{14}
\]

Each \((s,S)\) fixes
\[
j=as+pU,\qquad q=(T+sV)/U,
\]
and therefore the ordered first chord
\[
x=(S+j)/2,\qquad y=(S-j)/2
\]
if integral.

The second chord has fixed
\[
j'=s,\qquad q'=a q+pV.
\]
By the same cubic divided-difference quadratic, its sum \(S'=z+w\) has at most two values, hence at most two ordered physical lifts.

Consequently
\[
\boxed{
\#\{
\text{physical four-root records with fixed }(p,t,a,U,V),
\ U\ne0
\}
\le M^{o(1)}.
}
\tag{15}
\]

This bound is **global across physical anchors**.

## 6. Why this does not over-refine the projected defect

For \(a\ne1,\ U\ne0\), equation (4) gives
\[
j'=\frac{h-pU}{a-1}.
\tag{16}
\]
As \(h\) varies, \(j'\) varies. Thus one fixed state
\[
(a,U,V)
\]
can genuinely occur at more than one \(h\); the state has not encoded the projected vertex away.

At a fixed projected cell \((D=t,h)\), (16), (6), and (7) recover
\[
(j,j',q,q')
\]
uniquely, so the physical cell fibre is in fact at most four. But globally the state may traverse a divisor-thin set of different \(h\)'s.

This is the correct coarse/fine balance missing from the retracted pair-code application.

## 7. Affine line description across projected defects

Still with \(a\ne1,\ U\ne0\), parameterize the state by
\[
s=j'.
\]
Then
\[
h=(a-1)s+pU,
\tag{17}
\]
\[
j=as+pU,
\tag{18}
\]
\[
q=(T+sV)/U,
\tag{19}
\]
\[
q'=a(T+sV)/U+pV.
\tag{20}
\]

Thus a fixed canonical full label traces an exact one-parameter affine line in the invariant space
\[
(j,j',q,q')
\]
as the projected defect varies.

The norm equation (11) is the physical-root cut on that affine line.

This explains both facts:
- a fixed **first-line** label \((a,U)\) can carry linear mass when \(V\) varies (A08.17);
- a fixed **full** label \((a,U,V)\) at fixed \(t\) is divisor-thin when \(U\ne0\).

No contradiction exists.

## 8. C04 consequence and remaining interface

On one fixed nonzero \((p,t)\) slice, assign every cleaned p-unit record its deterministic canonical single full label
\[
\sigma=(a,U,V).
\]

For any state that could connect two distinct projected defects:
\[
a\ne1,\qquad U\ne0
\]
by (5), and its global physical support is
\[
M^{o(1)}
\]
by (15).

Therefore the **multiplicity side** of the desired anchor-free coarse-state theorem is proved for this canonical label, without invoking the unintegrated B03 branch-level global theorem.

What remains is the representation/charging side:

> prove that the original endpoint-disjoint C01/C02 off-diagonal can be charged to same-canonical-label incidences (or a bounded/subpower family of such labels) in the direction needed for an upper bound.

A deterministic one-label partition alone is not enough, because interactions between records carrying different labels must not be discarded. This is exactly the lesson of checkpoint 06.

If such a reverse charge is supplied, checkpoint 01 may then use
\[
\Delta=M^{o(1)}
\]
for the canonical single-label state, while preserving real \(h\)-variation.

## 9. NEXT

1. Build the reverse charge from a projected off-diagonal pair \((r,r')\) to a shared/compatible canonical coarse label, or prove a bounded-overlap mixture over primitive directions.
2. Use the newest C01 direction-height theorem to pay the low-height part of that charge.
3. On the high-direction part, retain the cofactor phase / first lift before absolute values.
4. Keep the \(a=1\) and \(U=0\) lanes out of the off-diagonal codegree automatically via (5), rather than treating them as unexplained exceptional fibres.

Regression: \`experiments/c04_canonical_single_label_norm_fibre.py\`.
