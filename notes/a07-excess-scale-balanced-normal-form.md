# A07 — excess-scale balanced normal form for a bad fixed level

**Status: PROVED reduction.**  This combines the unconditional all-six
physical separation, the primitive determinant strip, and the elementary
large-gcd / derivative-conductor tails into one simultaneous normal form.
The unrestricted nonzero fixed-level target remains open.

Work on the canonical one-sign depressed tail
\[
f(u)=u^3+\kappa u
\]
and fix one nonzero four-distinct level
\[
\tau=f(x)+f(w)-f(y)-f(z).
\]
Let the level contain
\[
m
\]
records.

Use
\[
s=x+w,\qquad r=y+z,
\]
\[
a=x^2-xw+w^2+\kappa,\qquad
b=y^2-yz+z^2+\kappa,
\]
so
\[
\tau=sa-rb.
\]
Write
\[
g=(s,r),\qquad h=(a,b),
\]
\[
s=gs_0,\quad r=gr_0,\qquad
a=ha_0,\quad b=hb_0.
\]
Then
\[
s_0a_0-r_0b_0=\tau/(gh).
\]

Fix a small \(\varepsilon>0\) and put
\[
\boxed{
H=\frac{m}{M^\varepsilon n},
\qquad
U=\frac{M}{H}.
}
\tag{1}
\]
Assume \(H\ge M^\varepsilon\), which is automatic for a fixed-power
superlinear level after choosing \(\varepsilon\) sufficiently small.

The point is that every bad level has a positive-mass subfamily living
simultaneously between these reciprocal scales.

## 1. All six physical distances exceed H

The all-six short-pair theorem gives, with an intermediate exponent chosen
much smaller than \(\varepsilon\),
\[
\#\{r:\min_{i<j}|u_i-u_j|\le H\}
\ll
M^{o(1)}nH
=
M^{-\varepsilon+o(1)}m.
\tag{2}
\]
Thus this sector is \(o(m)\).

On the survivor,
\[
\min_{i<j}|u_i-u_j|>H.
\tag{3}
\]

## 2. All four primitive determinant entries exceed H

The primitive-strip theorem gives
\[
\#\{r:
\min(|s_0|,|r_0|,|a_0|,|b_0|)\le H
\}
\ll
M^{o(1)}Hn
=
M^{-\varepsilon+o(1)}m.
\tag{4}
\]
Delete this sector as well.  Hence
\[
\boxed{
|s_0|,|r_0|,|a_0|,|b_0|>H.
}
\tag{5}
\]

## 3. The pair-sum gcd g is below U

There is a simple tail bound complementary to the primitive strip:
\[
\boxed{
\#\{r:g=(s,r)\ge G\}
\ll_{P,\eta}
M^\eta n\left(1+\frac{M}{G}\right).
}
\tag{6}
\]

Proof.  Since \(g\mid\tau\), only \(M^{o(1)}\) values of \(g\) occur.
For one fixed \(g\), choose the outer endpoint \(x\in A\).  The condition
\[
g\mid s=x+w
\]
puts \(w\) in one residue class modulo \(g\), hence gives at most
\[
O(1+M/g)
\]
integer candidates before membership in \(A\).  Once \((x,w)\) is fixed,
the opposite same-sign pair has one exact binary cubic sum and therefore
only \(M^{o(1)}\) lifts.  Summing over the divisor values of \(g\) proves
(6), after epsilon reassignment.

Take
\[
G=U=M/H.
\]
Then
\[
n(1+M/U)=n(1+H),
\]
so (6) costs only
\[
M^{-\varepsilon+o(1)}m.
\]
Therefore
\[
\boxed{
g<U.
}
\tag{7}
\]

## 4. Both internal derivative conductors are below U

From the primitive determinant/conductor theorem,
\[
c_U=(s,a)=(s,f'(x))=(s,f'(w)),
\]
\[
c_V=(r,b)=(r,f'(y))=(r,f'(z)),
\]
and
\[
\#\{c_U\ge C\}+\#\{c_V\ge C\}
\ll
M^{o(1)}n\left(1+\frac{M}{C}\right).
\tag{8}
\]

With
\[
C=U=M/H,
\]
this again costs \(M^{-\varepsilon+o(1)}m\).  Hence on the same surviving
subfamily
\[
\boxed{
(s,a)<U,\qquad (r,b)<U.
}
\tag{9}
\]

## 5. Physical factors are large

From the one-sign tail and (3),
\[
|s|=|x+w|>|x-w|>H,
\qquad
|r|=|y+z|>|y-z|>H.
\tag{10}
\]
The quadratic cofactor identities give
\[
4(a-\kappa)=s^2+3(x-w)^2,
\]
\[
4(b-\kappa)=r^2+3(y-z)^2.
\]
Thus
\[
|a|,|b|\gg_P H^2
\tag{11}
\]
for large \(H\).

The two opposite-sign resultant factors
\[
A_1=(x-y)(w-z),\qquad
B_1=(x-z)(w-y)
\]
satisfy
\[
|A_1|,|B_1|>H^2,
\tag{12}
\]
and
\[
\boxed{
|R|=|A_1B_1|>H^4.
}
\tag{13}
\]
The full Vandermonde is \(>H^6\).



## 5.1. Absolute escape of the near-injective product coordinates

The earlier three-product theorem gives, after deleting a pointwise
\(M^{o(1)}n\) resonant sector,
\[
\max_A m_{\tau,A},
\qquad
\max_B m_{\tau,B},
\qquad
\max_C m_{\tau,C}
\le M^{o(1)}.
\tag{13a}
\]

Therefore for every \(K\ge1\),
\[
\#\{r:0<|A(r)|\le K\}
+
\#\{r:0<|B(r)|\le K\}
+
\#\{r:0<|C(r)|\le K\}
\ll M^{o(1)}K.
\tag{13b}
\]
The zero-factor sectors are already included in the target-sized resonant
deletion.

Choose
\[
K=\frac{m}{M^\varepsilon}.
\tag{13c}
\]
After another \(o(m)\) deletion,
\[
\boxed{
|A|,|B|,|C|>\frac{m}{M^\varepsilon}.
}
\tag{13d}
\]

Since the actual resultant factors exactly as
\[
\mathcal R=AB,
\]
the same survivor satisfies the much stronger absolute resultant bound
\[
\boxed{
|\mathcal R|>\frac{m^2}{M^{2\varepsilon}}.
}
\tag{13e}
\]

At critical height, for
\[
m\ge n^{1+\delta},
\]
this is
\[
|A|,|B|,|C|>n^{1+\delta-o(1)},
\qquad
|\mathcal R|>n^{2+2\delta-o(1)}.
\tag{13f}
\]

This is independent of the physical short-pair argument.  The two inputs
are complementary:

- all-six separation controls every individual root gap from below;
- one-coordinate near-injectivity controls the **products** \(A,B,C\)
  from below at the much larger excess scale.

In the outer-inner ordered sector,
\[
|A|=p\,r,
\qquad
|B|=(p+q)(q+r),
\]
so (13d) becomes
\[
\boxed{
pr,\ (p+q)(q+r)>mM^{-\varepsilon}.
}
\tag{13g}
\]



## 5.2. The ordinary and square defects also escape zero

Two existing pointwise row bounds can be used at the same excess scale.

First, the repeated-weight fixed-linear-label theorem gives
\[
\boxed{
m_{\tau,h}\ll_{P,\eta}M^\eta n
}
\tag{13h}
\]
for every prescribed ordinary defect \(h\) on a nonzero scalar level.

Second, the fixed-level bounded-degree defect-curve theorem applied to the
horizontal line \(q=q_0\) gives
\[
\boxed{
m_{\tau,q_0}\ll_{P,\eta}M^\eta n
}
\tag{13i}
\]
for every prescribed ordinary square defect \(q_0\).

Therefore
\[
\#\{r:|h(r)|\le K\}
+
\#\{r:|q(r)|\le K\}
\ll
M^\eta K n.
\tag{13j}
\]

With
\[
K=H=\frac{m}{M^\varepsilon n},
\]
another \(o(m)\) deletion leaves
\[
\boxed{
|h|>H,\qquad |q|>H.
}
\tag{13k}
\]

This is independent of the all-six physical separation: large individual
root gaps could still have cancelled in \(h\), but the fixed-row theorem
rules out a bad level being carried by those cancellations.

At the unit levels, where
\[
h=r-p<0,
\]
(13k) sharpens the gap orientation to
\[
\boxed{
p-r=|h|>H.
}
\tag{13l}
\]
Thus the two exterior gaps are not merely large and coprime; their
difference is itself at the excess scale.

## 6. Balanced bad-level normal form

After deleting \(o(m)\) records, a bad level may therefore be assumed to
satisfy simultaneously
\[
\boxed{
\begin{gathered}
\min_{i<j}|u_i-u_j|>H,\\
|s|,|r|>H,\qquad |a|,|b|,|A_1|,|B_1|\gg H^2,\\
|s_0|,|r_0|,|a_0|,|b_0|>H,\\
g=(s,r)<U,\qquad (s,a),(r,b)<U,\\
|R|>H^4,
\end{gathered}
}
\tag{14}
\]
where
\[
HU=M.
\tag{15}
\]

At the critical height
\[
M\asymp n^2
\]
and for
\[
m\ge n^{1+\delta},
\]
choose \(\varepsilon\ll\delta\).  Then
\[
\boxed{
H=n^{\delta-o(1)},
\qquad
U=n^{2-\delta+o(1)}.
}
\tag{16}
\]

Thus the generic all-integer residual is confined to a reciprocal
two-scale annulus: every actual and primitive quantity is bounded away from
zero at the excess scale, while the reusable pair-sum gcd and derivative
conductors are bounded away from the ambient scale.

This is compatible with the stronger self-scaled density/long-gap theorem:
if the root distribution has no scale-\(m n^{-\xi}\) density increment, the
lower scale \(H\) in (14) can be replaced by the much larger
\(m n^{-\xi}\) for the physical distances and cofactors.

## 7. Successor

The useful next split is now narrow.

1. On a genuine first-prime level, combine (14) with the A02 cleanup and
   A07 p-adic depth theorem.  Depth one has the only potentially large
   projective slope fibre; depths two and three are already slope-dispersed.
2. On the no-prime / all-integer branch, especially \(\tau=\pm1\), exploit
   the fixed determinant with all primitive entries \(>H\) and all internal
   conductors \(<U=M/H\).  Any new obstruction must live inside this
   annulus; low factors, close roots, and almost-maximal conductors are
   already target-sized.
