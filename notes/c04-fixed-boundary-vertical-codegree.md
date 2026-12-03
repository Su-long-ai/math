# C04 checkpoint 29 — fixed-boundary vertical codegree: generic quotient fibres are quartic and constant-ratio source pairs have bounded degree

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED vertical-codegree theorem for the physical one-character B09 quotient phase. Scalar eighth remains OPEN.

Main now has two exact inputs:

- the common-boundary carrier has a genuine two-port Hilbert--Schmidt normal form with the **full center record** retained;
- for one fixed source chord \(c\) and one fixed graph boundary root \(z\), the actual physical B09 quotient phase
  \[
  \theta(c;z,w)=\lambda/\mu
  \]
  has at most two companion roots \(w\) at one prescribed phase value.

The remaining off-diagonal port question is what happens for **two different source chords**.

This checkpoint proves the correct statement.

Fix one graph boundary root \(z\).  On the clean B09 chart, for any two distinct source chords
\[
c_1,\ c_2
\]
the ratio
\[
\boxed{
F_{c_1,c_2;z}(w)
=
\frac{\theta(c_2;z,w)}
     {\theta(c_1;z,w)}
}
\tag{1}
\]
has one of two behaviours:

1. **generic pair:** \(F\) is nonconstant, and every prescribed nonzero value has at most
   \[
   \boxed{4}
   \]
   companion roots \(w\);

2. **constant-ratio pair:** the two source chords lie in an explicit exceptional graph of uniformly bounded source degree:
   - outside one harmonic involution class, every source has at most \(5\) possible constant-ratio partners;
   - on the harmonic class, every source has at most \(3\) possible distinct constant-ratio partners.

Thus the constant-ratio pairs do **not** form a dense source-pair family.

For a physical source family \(\mathcal C\) and a fixed boundary root \(z\), if the allowed companion roots belong to \(A\), \(|A|=n\), the one-character vertical \(C_4\) count satisfies
\[
\boxed{
\#\mathcal Q_z
\ll
|\mathcal C|^2 n
+
|\mathcal C|n^2.
}
\tag{2}
\]

In particular, for the full physical chord scale
\[
|\mathcal C|\le n^2,
\]
\[
\boxed{
\#\mathcal Q_z\ll n^5.
}
\tag{3}
\]

This is one full power below the unrestricted \(n^6\) source-pair/companion-pair count and is exactly the vertical-codegree input requested by the new two-port HS integrator route.

No target-row slice, voltage coordinate, or second multiplicative character is used.

---

## 1. Fixed-source phase as a quadratic rational map

After depression,
\[
P_\kappa(X)=X^3+\kappa X,
\qquad
Q(a,b)=a^2+ab+b^2+\kappa.
\]

Fix
\[
c=(x,y),
\qquad
z.
\]

On the live chart, the integrator fixed-boundary computation gives
\[
\theta(c;z,w)
=
\operatorname{const}_{c,z}\,
\frac{N_{c,z}(w)}{D_{c,z}(w)},
\tag{4}
\]
where \(N,D\) are quadratic polynomials in \(w\).

The source-only scalar in (4) is irrelevant for phase fibres.

Write
\[
R_c(w)=N(w)/D(w).
\]

For two companion variables \(w,v\),
\[
N(w)D(v)-N(v)D(w)
\]
is divisible by \(w-v\).

The quotient is a symmetric bilinear form
\[
\boxed{
N(w)D(v)-N(v)D(w)
=
-(y-z)(w-v)
\bigl(
\mathfrak A\,wv
+
\mathfrak B(w+v)
+
\mathfrak C
\bigr).
}
\tag{5}
\]

Hence every nonconstant source phase carries a canonical Möbius fibre involution
\[
\boxed{
v
=
-\frac{\mathfrak B w+\mathfrak C}
       {\mathfrak A w+\mathfrak B}.
}
\tag{6}
\]

If two phase functions are scalar multiples, their fibre involutions are identical.

That converts the constant-ratio problem into a source-to-involution fibre problem.

---

## 2. Boundary-shift coordinates

Put
\[
a=x-z,\qquad
j=x-y,\qquad
W=w-z,
\]
and
\[
K=\kappa+3z^2.
\]

The live chart has
\[
a\ne0,\qquad j\ne0.
\]

After translating the involution from \(w\) to \(W=w-z\), its projective coefficients are
\[
\boxed{
A
=
K+6za+3a^2-2aj,
}
\tag{7}
\]
\[
\boxed{
B
=
j(K+aj),
}
\tag{8}
\]
\[
\boxed{
C
=
j\bigl(
Kj+6za^2+3a^3-3a^2j+aj^2
\bigr).
}
\tag{9}
\]

They satisfy the exact identity
\[
\boxed{
C+(a-j)B-ajA=0.
}
\tag{10}
\]

Two further useful identities are
\[
B-jA
=
-3aj(2z+a-j),
\tag{11}
\]
\[
C-jB
=
3a^2j(2z+a-j).
\tag{12}
\]

The projective point
\[
[A:B:C]
\]
is the complete fibre-involution label.

---

## 3. Individual constant-phase resonance

The phase \(R_c\) is constant exactly when
\[
A=B=C=0.
\]

From \(B=0\) and \(j\ne0\),
\[
K+aj=0.
\tag{13}
\]

Then
\[
A=3a(2z+a-j).
\]

Since \(a\ne0\), \(A=0\) forces
\[
j=2z+a.
\]

Returning to physical coordinates,
\[
\boxed{
y=-z,
}
\tag{14}
\]
and (13) becomes
\[
\boxed{
\kappa+x^2+2z^2=0.
}
\tag{15}
\]

This is exactly the vertical-constant resonance already identified in the integrator fixed-source theorem.

On the live positive transformed tail,
\[
y>0,\qquad z>0,
\]
so (14) is impossible.

Without that tail convention it is a fixed zero-dimensional arithmetic exception and is handled separately.

Below all sources are nonconstant.

---

## 4. Nonharmonic involution fibres have size at most six

Assume
\[
\boxed{B\ne0.}
\tag{16}
\]

Normalize the projective involution by \(B\):
\[
u=A/B,\qquad v=C/B.
\]

Identity (10) gives
\[
v+(a-j)-aju=0.
\tag{17}
\]

### Generic subchart: \(1+au\ne0\)

Then
\[
\boxed{
j=\frac{a+v}{1+au}.
}
\tag{18}
\]

Substitute (18) into
\[
A=uB.
\]

After clearing the denominator, \(a\) satisfies
\[
\boxed{
\begin{aligned}
0={}&
3u^2a^4
+(6zu^2+3u)a^3
+(12zu-4uv+1)a^2
\\
&+
(-Ku^2v+Ku+6z-uv^2-2v)a
+K(1-uv).
\end{aligned}
}
\tag{19}
\]

This polynomial is never identically zero:

- if \(u\ne0\), its leading coefficient is \(3u^2\ne0\);
- if \(u=0\), its \(a^2\)-coefficient is \(1\).

Therefore there are at most four source values \(a\), and then \(j\) is uniquely determined by (18).

### Denominator subchart: \(1+au=0\)

Equation (17) then also requires
\[
a+v=0.
\]

Thus
\[
a=-u^{-1}
\]
is fixed.

The equation \(A=uB\) reduces to the quadratic
\[
\boxed{
u^2j^2
+
(2u-Ku^3)j
+
(Ku^2-6zu+3)
=
0.
}
\tag{20}
\]

Hence at most two additional sources occur.

Combining the two subcharts,
\[
\boxed{
B\ne0,\ [A:B:C]\text{ fixed}
\Longrightarrow
\#\{c\}\le6.
}
\tag{21}
\]

Thus any one nonharmonic source has at most five other source chords whose phase could be a scalar multiple of its phase.

---

## 5. The unique harmonic involution family

Now assume
\[
B=0.
\]

Since \(j\ne0\),
\[
\boxed{
K+aj=0.
}
\tag{22}
\]

If \(A=0\), §3 gives the already-separated individual constant-phase resonance.

So on the nonconstant harmonic branch \(A\ne0\).

Using (10),
\[
C=ajA=-KA.
\]

Therefore every harmonic source has the **same** fibre involution
\[
\boxed{
[A:B:C]
=
[1:0:-K].
}
\tag{23}
\]

In shifted companion coordinates,
\[
\boxed{
WV=K.
}
\tag{24}
\]

This is a genuine finite-field resonance: the source-to-involution map is not finite-to-one on this branch.

However, equality of fibre involutions is only a necessary condition for two phase functions to be scalar multiples.

The stronger scalar-multiple condition is still sparse.

---

## 6. Constant-ratio partners inside the harmonic family are cubic

On the harmonic branch write
\[
j=-K/a.
\]

Normalize the rational phase by a harmless source scalar so that its leading value at \(W=\infty\) is the same for every harmonic source.

Take two harmonic sources with parameters
\[
a_1\ne a_2.
\]

If their phase functions are scalar multiples, the coefficient of \(W^3\) in the normalized cross-product identity must vanish.

After dividing the obvious factor \(a_1-a_2\), the necessary equation is
\[
\boxed{
\begin{aligned}
0={}&
a_1a_2^3
+
a_1(2z+a_1)a_2^2
\\
&+
a_1(2K+2za_1+a_1^2)a_2
-
K^2.
\end{aligned}
}
\tag{25}
\]

Because
\[
a_1\ne0,
\]
(25) is a genuine cubic in \(a_2\).

Therefore
\[
\boxed{
\text{one harmonic source has at most three distinct constant-ratio partners.}
}
\tag{26}
\]

So even the positive-dimensional common-involution family yields a bounded-degree exceptional graph for the actual scalar-multiple relation.

The finite-field harmonic resonance is real, but it is not a dense constant-ratio obstruction.

---

## 7. Generic vertical quotient fibre is at most four

Take two distinct source chords
\[
c_1,c_2.
\]

If
\[
F_{c_1,c_2;z}(w)
=
\theta(c_2;z,w)/\theta(c_1;z,w)
\]
is nonconstant, then after clearing the four quadratic phase factors, the equation
\[
F_{c_1,c_2;z}(w)=\rho
\]
has degree at most four in \(w\).

Hence
\[
\boxed{
\#\{w:F(w)=\rho\}\le4.
}
\tag{27}
\]

If \(F\) is constant, the two source phases are scalar multiples.

By §§4--6, the graph of such distinct source pairs has uniformly bounded source degree:

- at most \(5\) in the nonharmonic sector;
- at most \(3\) in the harmonic sector;
- plus the already-separated zero-dimensional individual constant-phase exception.

This proves the dichotomy stated at the start.

---

## 8. Fixed-boundary one-character \(C_4\) count

Let \(\mathcal C\) be any clean physical source-chord family.

Fix one physical graph boundary root
\[
z.
\]

Let the allowed companions \(w\) belong to the physical root set \(A\), so there are at most \(n\) choices.

Count ordered quadruples
\[
(c_1,c_2,w_1,w_2)
\]
satisfying the physical one-character holonomy
\[
\boxed{
\frac{\theta(c_2;z,w_2)}
     {\theta(c_1;z,w_2)}
=
\frac{\theta(c_2;z,w_1)}
     {\theta(c_1;z,w_1)}.
}
\tag{28}
\]

### Source diagonal

For
\[
c_1=c_2,
\]
there are at most
\[
|\mathcal C|\,n^2
\]
quadruples.

### Distinct nonexceptional source pair

Choose
\[
(c_1,c_2)
\]
and \(w_1\).

Equation (27) leaves at most four choices for \(w_2\).

Contribution:
\[
\le
4|\mathcal C|^2n.
\]

### Constant-ratio source pair

The exceptional source-pair graph has bounded degree, so there are
\[
O(|\mathcal C|)
\]
ordered exceptional pairs.

For them use the trivial \(n^2\) companion-pair bound.

Contribution:
\[
O(|\mathcal C|n^2).
\]

Therefore
\[
\boxed{
\#\mathcal Q_z
\ll
|\mathcal C|^2n
+
|\mathcal C|n^2.
}
\tag{29}
\]

This is (2).

---

## 9. Operator consequence for the two-port HS route

Let
\[
A_{c,w}
\]
be arbitrary complex or Hilbert-valued coefficients on the clean fixed-boundary port matrix and let
\[
|A_{c,w}|\le\alpha.
\]

Define
\[
M_\chi(c,w)
=
A_{c,w}\chi(\theta(c;z,w)).
\]

Multiplicative-character orthogonality and (29) give
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|M_\chi\|_{S_4}^4
\ll
\alpha^4
\left(
|\mathcal C|^2n+|\mathcal C|n^2
\right).
}
\tag{30}
\]

The theorem is stable under arbitrary physical deletions, exact-code decorations, and retention of the full center record in the Hilbert coefficient.

This is exactly the form required by the new two-port factorization
\[
M=XDY:
\]
the common graph boundary stays as the outer HS coordinate, while the one physical character controls the off-diagonal source-port coherence inside a fixed boundary column.

No prefix direct sum is introduced.

---

## 10. Successor

The vertical phase geometry is now closed at bounded codegree.

The remaining two-port question is quantitative:

> insert (30) into the exact weighted port operators \(X\) and \(Y\), with their genuine
> \[
> 1/(N_rN_s)
> \]
> factors, and compute the resulting Hilbert--Schmidt norm of
> \[
> XDY
> \]
> without replacing the center-record weights by unweighted source counts.

If the weighted \(S_4\)-to-HS interpolation supplies the missing \(n^{-1}\) port saving, the common-boundary route closes without voltage or prefix extraction.

If not, the failed weighted norm will identify the exact surviving center-load quantity.

No global STATUS.md or HANDOFF.md edit is made.
