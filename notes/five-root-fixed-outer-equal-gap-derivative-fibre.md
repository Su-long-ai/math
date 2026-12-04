# Equal-gap fixed-outer subbranch: the heavy derivative colour has bounded source-chord fibres

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** exact subbranch strengthening of \`five-root-fixed-outer-derivative-source-rank.md\`.  When the two fixed target chords have the same nonzero ordinary gap, a fixed derivative colour has only boundedly many source chords at every good \(q\), except when \(q\) divides one explicit bounded-degree target exceptional polynomial.  No CP20 placement is used.

## 1. Fixed equal-gap target chords

Work with
\[
P_\kappa(X)=X^3+\kappa X.
\]

Fix two literal target chords
\[
d_1=(a_1,v_1),
\qquad
d_2=(a_2,v_2),
\]
on the common one-sign injective tail and assume
\[
\boxed{
a_1-v_1=a_2-v_2=r\ne0.
}
\tag{1}
\]

Write
\[
v_i=a_i-r.
\]

The chords are distinct, so
\[
a_1\ne a_2.
\]

For a center source chord
\[
c=(x,y),
\qquad
j=x-y,
\qquad
s=x+y,
\]
put
\[
q_c=Q_\kappa(x,y)
=\frac{3s^2+j^2}{4}+\kappa,
\]
\[
q_i=Q_\kappa(a_i,v_i).
\]

The literal one-port voltage is
\[
\zeta_i
=
r\,
\frac{jq_c-rq_i}{j-r}.
\tag{2}
\]

## 2. The additive derivative pins the source gap

Subtract (2):
\[
\boxed{
\zeta_2-\zeta_1
=
\frac{r^2(q_1-q_2)}{j-r}.
}
\tag{3}
\]

On the common positive monotone tail,
\[
q_i
=
3a_i^2-3a_i r+r^2+\kappa.
\]
Hence
\[
q_1-q_2
=
3(a_1-a_2)(a_1+a_2-r).
\tag{4}
\]

The factor
\[
a_1+a_2-r
\]
cannot vanish on the positive tail: if it did then
\[
v_1=a_1-r=-a_2.
\]

Therefore
\[
q_1\ne q_2.
\tag{5}
\]

Consequently every live additive derivative value
\[
B_{\rm add}=\zeta_2-\zeta_1
\]
is nonzero and determines
\[
\boxed{
j
=
r+\frac{r^2(q_1-q_2)}{B_{\rm add}}.
}
\tag{6}
\]

So after fixing the additive half of the heavy derivative colour, the
source chord has only the one remaining sum parameter \(s\).

## 3. Multiplicative quotient as a rational function of the source sum

In gap-sum coordinates the physical B09 quotient for one target chord
with gap \(r\) and sum
\[
t=a+v=2a-r
\]
is
\[
\nu_{r,t}(j,s)
=
\frac{L_{r,t}A_{r,t}B_{r,t}}
{
2j(j^2+4\kappa+3s^2)C_{r,t}
},
\tag{7}
\]
where
\[
L_{r,t}
=
-j+r-s+t,
\]
\[
A_{r,t}
=
-j^2r+4j\kappa+jr^2+3jt^2
-4\kappa r-3rs^2,
\]
\[
B_{r,t}
=
j^2+jr+2js+jt+4\kappa+r^2+rs+2rt+s^2+st+t^2,
\]
\[
\begin{aligned}
C_{r,t}
={}&
-j^3-4j\kappa+js^2-2jst-2jt^2\\
&+4\kappa r+r^3+2rs^2+2rst-rt^2.
\end{aligned}
\]

The common source factor
\[
2j(j^2+4\kappa+3s^2)
\]
cancels from
\[
\boxed{
B_{\rm mult}(s)
=
\frac{\nu_{r,t_2}(j,s)}
{\nu_{r,t_1}(j,s)},
}
\tag{8}
\]
where
\[
t_i=2a_i-r
\]
and \(j\) is already fixed by (6).

Thus (8) is a bounded-degree rational function in one variable \(s\).

## 4. A necessary condition for (8) to be constant

Suppose (8) is constant as a rational function of \(s\).

The numerator of (8) contains the linear factor
\[
L_{r,t_2},
\]
whose zero is
\[
s_2=t_2+r-j.
\tag{9}
\]

At this point,
\[
L_{r,t_1}(s_2)=t_1-t_2\ne0.
\tag{10}
\]

Also
\[
C_{r,t_2}(s_2)
=
4(r-j)P_\kappa'(a_2),
\tag{11}
\]
which is nonzero on the live chart:
\[
j\ne r
\]
by (3), and the target roots are derivative-regular.

Therefore constancy forces
\[
A_{r,t_1}(s_2)B_{r,t_1}(s_2)=0.
\tag{12}
\]

Similarly, at
\[
s_1=t_1+r-j,
\]
constancy forces
\[
A_{r,t_2}(s_1)B_{r,t_2}(s_1)=0.
\tag{13}
\]

The two \(B\)-values are equal:
\[
B_{r,t_1}(s_2)
=
B_{r,t_2}(s_1)
=
4Q_\kappa(a_1,a_2).
\tag{14}
\]

Because
\[
Q_\kappa(a_1,a_2)
=
\frac{P_\kappa(a_1)-P_\kappa(a_2)}
{a_1-a_2},
\]
the injective tail gives
\[
Q_\kappa(a_1,a_2)\ne0.
\tag{15}
\]

Hence (12)--(13) reduce to
\[
A_{r,t_1}(s_2)=0,
\qquad
A_{r,t_2}(s_1)=0.
\tag{16}
\]

## 5. The two conditions force one explicit target exceptional polynomial

Subtract the two equations in (16).  Since
\[
a_1\ne a_2,
\]
one obtains
\[
\boxed{
j(2r-a_1-a_2)
=
r(a_1+a_2).
}
\tag{17}
\]

The denominator
\[
2r-a_1-a_2
\]
cannot vanish on the positive tail: it would imply
\[
v_1+v_2=0.
\]
Thus
\[
j
=
\frac{r(a_1+a_2)}
{2r-a_1-a_2}.
\tag{18}
\]

Insert (18) into either equation in (16).  The remaining numerator is,
up to the nonzero physical factors
\[
r,\qquad
r-a_1-a_2,\qquad
2r-a_1-a_2,
\]
the explicit polynomial
\[
\boxed{
\begin{aligned}
\mathcal E_\kappa(a_1,a_2,r)
={}&
3a_1^3+3a_1^2a_2-6a_1^2r
+3a_1a_2^2\\
&+2\kappa a_1+2a_1r^2
+3a_2^3-6a_2^2r\\
&+2\kappa a_2+2a_2r^2
-4\kappa r.
\end{aligned}
}
\tag{19}
\]

The factor
\[
r-a_1-a_2
\]
would imply
\[
v_1=-a_2
\]
and is impossible on the common positive tail.

Therefore:
\[
\boxed{
B_{\rm mult}(s)\text{ constant}
\Longrightarrow
\mathcal E_\kappa(a_1,a_2,r)=0
}
\tag{20}
\]
on the characteristic-zero live chart, and after reduction
\[
\boxed{
B_{\rm mult}(s)\text{ constant mod }q
\Longrightarrow
\mathcal E_\kappa(a_1,a_2,r)\equiv0\pmod q
}
\tag{21}
\]
away from the fixed denominator/derivative primes.

## 6. Bounded fixed-colour fibre off the exceptional divisor

Assume
\[
\boxed{
q\nmid
\mathcal E_\kappa(a_1,a_2,r)
}
\tag{22}
\]
and the standard clean-chart conditions.

Fix the full derivative colour
\[
b=(B_{\rm add},B_{\rm mult}).
\]

Equation (6) fixes \(j\).

By (20)--(22), (8) is a nonconstant bounded-degree rational function of
\(s\).  Hence
\[
B_{\rm mult}(s)=b_{\rm mult}
\]
has only
\[
O_P(1)
\]
solutions over the algebraic closure of \(\mathbf F_q\).

Thus:
\[
\boxed{
\#\{(x,y)\bmod q:
\mathcal D_{d_1,d_2}(x,y)=b\}
=
O_P(1)
}
\tag{23}
\]
on the equal-gap clean branch.

Global q-root injectivity then lifts these residue source chords to only
\(O_P(1)\) actual source chords, and the fixed exact center level completes
the two remaining center roots in
\[
M^{o(1)}
\]
ways by the nonzero binary cubic-difference theorem.

Therefore
\[
\boxed{
\text{equal target gap}
+
q\nmid\mathcal E_\kappa
+
\text{fixed derivative colour}
\Longrightarrow
M^{o(1)}
\text{ physical centers}.
}
\tag{24}
\]

## 7. Consequence for high-center same-b concentration

If one fixed outer pair has equal selected target gaps and polynomially many
centers carrying the same derivative colour, then necessarily
\[
\boxed{
q\mid
\mathcal E_\kappa(a_1,a_2,r)
}
\tag{25}
\]
or one of the already-separated denominator/derivative exceptional charts
occurs.

The integer in (19) has polynomial height.

Hence when
\[
\mathcal E_\kappa\ne0
\]
exactly, the selected root-scale \(q\) is attached to a new explicit
nonzero physical target label.

This gives a genuine divisor-attachment route for the equal-gap
concentrated branch.

If instead
\[
\boxed{
\mathcal E_\kappa=0
}
\tag{26}
\]
as an integer identity, the outer target chords lie on one explicit
bounded-degree characteristic-zero carrier.  That exact carrier is the
correct object to send to the existing physical algebraic/cross-prime
ledger; no modular-to-exact promotion is needed in this subcase.

This note does not assert that the global weight of (25) is automatically
negligible after \(q\) has already been selected.  The order of prime
selection still has to be respected.

## 8. Scope

The result is specific to the physically meaningful subbranch
\[
a_1-v_1=a_2-v_2\ne0.
\]

It does not claim the two selected target chords of every high-center outer
pair have equal gap.

Its value is that on this natural repeated-gap sector the fixed-outer
same-\(b\) problem is completely reduced to one explicit target exceptional
label rather than an unspecified Jacobian critical curve.
