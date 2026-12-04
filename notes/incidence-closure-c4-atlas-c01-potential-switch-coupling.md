# Hollow-C4 atlas embeds in the C01 row-score potential curves, with an exact switch/cell-shift coupling

**Branch:** \`research/incidence-closure-no-prime-menu\`  
**Status:** proved physical typing and three-switch cell-shift identities. This imports the existing C01 bounded-degree potential-curve incidence onto the same twelve roots, but also identifies the unresolved cross-cell aggregation. The unrestricted scalar eighth remains **OPEN**.

Fix the matching
\[
01\mid23,\qquad t_0=b_{23}-b_{01},
\]
and one bank-first prime
\[
p\mid t_0
\]
on which all twelve incidence roots are root/score-injective.

For \(i\in\{0,1\}\), \(k\in\{2,3\}\), the atlas record is
\[
\mathfrak q_{ik}^{(0)}
=
(\xi_k^{ik},\xi_i^{ik};\xi_k^{23},\xi_i^{01}).
\tag{1}
\]

## 1. Every atlas entry is literally a C01 conditional record

Put
\[
x=\xi_k^{ik},\quad y=\xi_i^{ik},\quad
z=\xi_k^{23},\quad w=\xi_i^{01}.
\]
By the incidence equations
\[
P(\xi_j^{ab})=v_j-b_{ab},
\]
we have
\[
P(x)-P(y)=v_k-v_i=:g_{ik},
\tag{2}
\]
and
\[
P(z)-P(w)
=
(v_k-b_{23})-(v_i-b_{01})
=
g_{ik}-t_0.
\tag{3}
\]
Therefore modulo the bank-first prime,
\[
\boxed{
P(x)-P(y)\equiv P(z)-P(w)\equiv g_{ik}\pmod p.
}
\tag{4}
\]

The row is nonzero on the score-injective chart. Hence \(\mathfrak q_{ik}^{(0)}\) is exactly one of C01's physical conditional records in original score row \(g_{ik}\).

No root is changed and the original reciprocal row weight is retained.

## 2. The C01 alternate score cell is a genuine atlas label

C01 further decomposes one row by the alternate pair score
\[
C=P(x)+P(w)\equiv P(y)+P(z)\pmod p.
\]
For (1),
\[
\boxed{
C_{ik}
=
v_i+v_k-b_{ik}-b_{01}
}
\tag{5}
\]
as an exact integer representative from the first expression.

The other expression is
\[
P(y)+P(z)
=
v_i+v_k-b_{ik}-b_{23}
=
C_{ik}-t_0,
\]
so (5) gives the correct common residue modulo \(p\).

Thus every one of the four atlas entries belongs to a genuine fixed C01 row-score cell
\[
(g_{ik},C_{ik}).
\]

## 3. The natural potential is the atlas quadratic moment split

Write the C01 natural potential coordinates as
\[
A=x^2+w^2,\qquad B=y^2+z^2.
\]
For the atlas state,
\[
\boxed{
A_{ik}
=
(\xi_k^{ik})^2+(\xi_i^{01})^2,
\qquad
B_{ik}
=
(\xi_i^{ik})^2+(\xi_k^{23})^2.
}
\tag{6}
\]

The raw quadratic defect from the twelve-root atlas is
\[
V_{ik}
=
(\xi_k^{ik})^2-(\xi_i^{ik})^2
-(\xi_k^{23})^2+(\xi_i^{01})^2.
\]
Therefore
\[
\boxed{
V_{ik}=A_{ik}-B_{ik}.
}
\tag{7}
\]

So C01's potential plane is the same exact quadratic raw-moment data already present on the four-record atlas.

For every fixed \((g_{ik},C_{ik})\), the physical potential support
\[
(A_{ik},B_{ik})
\]
lies on a bounded-degree plane curve, with the existing C01 physical fibre and original-weight bounds.

## 4. Opposite cell shifts are controlled by the other two switches

Define the two other exact switch levels
\[
t_1=b_{13}-b_{02},
\qquad
t_2=b_{12}-b_{03}.
\tag{8}
\]
Also put
\[
h=v_1-v_0,\qquad
d_{23}=v_3-v_2.
\tag{9}
\]

For the first opposite pair \(02|13\), (5) gives
\[
\begin{aligned}
C_{13}-C_{02}
&=(v_1+v_3-b_{13}-b_{01})
 -(v_0+v_2-b_{02}-b_{01})\\
&=h+d_{23}-t_1.
\end{aligned}
\tag{10}
\]

But the two row scores of the complementary opposite pair are
\[
g_{03}=v_3-v_0,\qquad
g_{12}=v_2-v_1,
\]
so
\[
g_{03}-g_{12}=h+d_{23}.
\]
Hence
\[
\boxed{
\tau^{(0)}_{02,13}
:=
C_{13}-C_{02}
=
(g_{03}-g_{12})-t_1.
}
\tag{11}
\]

Likewise,
\[
\begin{aligned}
C_{12}-C_{03}
&=(v_1+v_2-b_{12}-b_{01})
 -(v_0+v_3-b_{03}-b_{01})\\
&=h-d_{23}-t_2.
\end{aligned}
\]
Since
\[
g_{02}-g_{13}=h-d_{23},
\]
we obtain
\[
\boxed{
\tau^{(0)}_{03,12}
:=
C_{12}-C_{03}
=
(g_{02}-g_{13})-t_2.
}
\tag{12}
\]

Equations (11)--(12) are exact characteristic-zero identities, not congruences.

Thus one atlas's C01 alternate-score shift is the complementary switch atlas's opposite row-score difference minus that switch's exact scalar level.

## 5. Relation to the transverse native marks

For \(02|13\),
\[
g_{13}-g_{02}=d_{23}-h=:\Delta_1.
\tag{13}
\]
For \(03|12\),
\[
g_{12}-g_{03}=-(h+d_{23})=:\Delta_2.
\tag{14}
\]

A transverse prime on one opposite pair therefore also controls the C01 cell shift of the complementary pair:
\[
q\mid\Delta_1
\Longrightarrow
\boxed{
\tau^{(0)}_{03,12}\equiv -t_2\pmod q,
}
\tag{15}
\]
and
\[
q\mid\Delta_2
\Longrightarrow
\boxed{
\tau^{(0)}_{02,13}\equiv -t_1\pmod q.
}
\tag{16}
\]

This is the exact cross-matching transport of the transverse mark.

It does **not** make \(q\) a C01 native prime for the matching-0 records: C01's row equations at that atlas require a prime dividing \(t_0\). Likewise the two-native supplier normally keeps \(q\nmid t_i\) on the direction where \(q\) is transverse.

So (15)--(16) are a genuine cross-prime coupling, not a license to reuse the one-prime C01 theorem at \(q\).

## 6. What C01 incidence now gives for free

For every fixed pair of atlas row-score cells
\[
(g,C;h,D),
\]
C01's already-proved physical potential-curve theorem gives, for nonzero product-difference label \(c\),
\[
I_{g,C;h,D}(c)
\ll
M^{o(1)}(N_g+N_h),
\tag{17}
\]
and
\[
\sum_{c\ne0}I(c)^2
\ll
M^{o(1)}N_gN_h(N_g+N_h).
\tag{18}
\]

The original weighted form is
\[
\sum_{c\ne0}
\left|
\sum_{\substack{r\in(g,C),\,s\in(h,D)\\
(\Delta A)(\Delta B)=c}}
\frac{1}{n^2N_g}\frac{1}{n^2N_h}
\right|^2
\ll
M^{o(1)}n^{-8}\frac{N_g+N_h}{N_gN_h}.
\tag{19}
\]

Because (1) is the same physical atlas, arbitrary hollow/privacy deletions only decrease this positive within-cell count.

## 7. The remaining aggregation is now sharply typed

C01 itself warns that (19) cannot simply be summed coherently over all cells sharing a shift
\[
\tau=D-C.
\]

Equations (11)--(12) identify exactly what that shift is on a hollow C4:
it is not an anonymous cell label. It is a combination of

- the complementary opposite row-score difference;
- one of the other two exact switch levels.

Therefore a completion-sensitive synthesis theorem may work with the actual three-switch tuple
\[
(t_0,t_1,t_2)
\]
and the two complementary row-score differences, while applying (19) inside each fixed cell pair.

The missing theorem is no longer a local incidence estimate. It is a **cross-switch / cross-cell aggregation theorem**.

A particularly strong sufficient input would be a second genuine native prime on the appropriate companion switch, because (11) or (12) would then put the C01 score-plane shift and the complementary row difference in one same-prime geometry. That supplier is not presently available on the hollow-C4 corpus.

## 8. Consequence

The C01 row-score curve theorem is reusable here and need not be reproved.

The short incidence frontier can be stated as:

\[
\boxed{
\text{C01 within-cell curve/hyperbola payment}
+
\text{three-switch identities (11)--(12)}
+
\text{a legal cross-cell synthesis}.
}
\]

The first two parts are now rigorous on the same twelve roots. Only the last part remains open.

**Main scalar eighth estimate remains OPEN.**
