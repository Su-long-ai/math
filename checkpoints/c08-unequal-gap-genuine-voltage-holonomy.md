# C08 checkpoint 16 — genuine weighted-voltage + one-character holonomy: unequal source gaps are closed

**Status: PROVED the remaining \(j_1\ne j_2\) branch of C02 checkpoint 44.**

C08 checkpoint 15 closes the equal-source-gap branch.  This checkpoint
closes the complementary branch
\[
j_1\ne j_2.
\]

For two fixed live source chords \(c_1,c_2\), prescribe simultaneously

1. the genuine level-weighted B04 source-difference voltage
   \[
   \mathcal W_{12}(d)
   =
   \mathcal W(c_1,d)-\mathcal W(c_2,d),
   \]
2. the actual single-character B09 quotient holonomy
   \[
   \mathcal F_{12}(d)
   =
   \frac{\theta(c_2,d)}{\theta(c_1,d)},
   \qquad
   \theta=\lambda/\mu.
   \]

Then on the live nonzero-phase chart the target fibre is uniformly bounded:
\[
\boxed{
\#\{d:
(\mathcal F_{12}(d),\mathcal W_{12}(d))=(C,W)\}
\le 32
}
\tag{1}
\]
over the residue field, apart from the already-separated denominator and
zero-phase loci.

The proof is algebraic.  The weighted-voltage level is a degree-\(\le4\)
curve, the quotient-holonomy level is degree \(\le8\), and the calculation
below shows that when \(j_1\ne j_2\) they have **no live common component**.
Bézout then gives (1).

Combined with checkpoint 15, this completes the local common-component
problem posed in C02 checkpoint 44.

---

## 1. Source and target coordinates

Write the depressed cubic as
\[
P_\kappa(X)=X^3+\kappa X.
\]

For source \(i=1,2\), use midpoint-gap coordinates
\[
c_i=
\left(
m_i+\frac{j_i}{2},
m_i-\frac{j_i}{2}
\right),
\qquad
j_i\ne0.
\]

Its exact chord score is
\[
G_i
=
P_\kappa\!\left(m_i+\frac{j_i}{2}\right)
-
P_\kappa\!\left(m_i-\frac{j_i}{2}\right)
=
\frac{j_i}{4}
\left(
j_i^2+4\kappa+12m_i^2
\right).
\tag{2}
\]

Define the normalized source row
\[
\boxed{
r_i=\frac{G_i}{j_i^2}.
}
\tag{3}
\]

The live B09 chart has
\[
G_i\ne0,
\]
so
\[
r_i\ne0.
\]

Write the target as
\[
d=(z,w),
\qquad
q=z-w\ne0,
\]
and define its divided chord score
\[
R
=
\frac{P_\kappa(z)-P_\kappa(w)}{q}
=
3z^2-3qz+q^2+\kappa.
\tag{4}
\]

Set
\[
\Delta j=j_1-j_2\ne0.
\]

---

## 2. The genuine weighted-voltage level solves \(R\) explicitly

For one source-target edge, the physical level-weighted B04 voltage is
\[
\mathcal W(c_i,d)
=
\bigl(G_i-G(d)\bigr)\frac{q}{j_i-q},
\qquad
G(d)=qR.
\]

Therefore
\[
\mathcal W_{12}(d)=W
\]
is equivalent to
\[
q\left[
G_1j_2-G_2j_1
+
q(G_2-G_1)
+
(j_1-j_2)qR
\right]
=
W(j_1-q)(j_2-q).
\tag{5}
\]

Since
\[
j_1\ne j_2,
\]
this solves \(R\) as the Laurent quadratic
\[
\boxed{
R(q)
=
Q_0+\frac{Q_1}{q}+\frac{Q_2}{q^2},
}
\tag{6}
\]
where
\[
Q_0
=
\frac{W-(G_2-G_1)}{j_1-j_2},
\tag{7}
\]
\[
Q_1
=
-\frac{
G_1j_2-G_2j_1+W(j_1+j_2)
}{
j_1-j_2
},
\tag{8}
\]
\[
Q_2
=
\frac{Wj_1j_2}{j_1-j_2}.
\tag{9}
\]

Thus the voltage curve is equivalently the target quadratic
\[
\boxed{
z^2-qz-s_0(q)=0,
\qquad
s_0(q)=\frac{R(q)-q^2-\kappa}{3}.
}
\tag{10}
\]

A positive-dimensional common component would therefore force the
single-character holonomy equation to vanish identically modulo (10).

---

## 3. Reduce the B09 holonomy modulo the target quadratic

For source
\[
c_i=(x_i,y_i),
\]
put
\[
N_i
=
(z-x_i)P_\kappa[w,y_i]
-
(w-y_i)P_\kappa[z,x_i],
\tag{11}
\]
\[
D_i
=
P_\kappa(z)-P_\kappa(x_i),
\tag{12}
\]
where
\[
P_\kappa[a,b]
=
\frac{P_\kappa(a)-P_\kappa(b)}{a-b}.
\]

The cleared one-character quotient-holonomy level can be written
\[
\boxed{
H_C
=
(R-r_2q)N_1D_2
-
C(R-r_1q)N_2D_1.
}
\tag{13}
\]

Reduce \(H_C\) modulo (10).  Since (10) is quadratic in \(z\),
\[
\boxed{
H_C
\equiv
A(q)z+B(q)
\pmod{z^2-qz-s_0(q)}.
}
\tag{14}
\]

The coefficients \(A,B\) are Laurent polynomials in \(q\), with
\[
\deg_q A\le6,
\qquad
\deg_q B\le7.
\]

A common component of the voltage and holonomy curves forces
\[
\boxed{
A(q)\equiv0,
\qquad
B(q)\equiv0.
}
\tag{15}
\]

We now show that (15) is impossible on the live chart.

---

# Part I. The leading coefficient fixes the holonomy level

## 4. Highest Laurent coefficients

Direct reduction of (13) gives
\[
[q^6]A
=
\frac29(Cr_1-r_2),
\tag{16}
\]
\[
[q^7]B
=
-\frac19(Cr_1-r_2).
\tag{17}
\]

Because
\[
r_1,r_2\ne0,
\]
a common component must satisfy
\[
\boxed{
C=\frac{r_2}{r_1}.
}
\tag{18}
\]

Thus the candidate holonomy level is not free.

---

# Part II. Equal normalized source rows are impossible

## 5. The branch \(r_1=r_2\)

Assume
\[
r_1=r_2=r.
\]
Then (18) gives
\[
C=1.
\]

The equality of normalized rows is
\[
r
=
\frac{j_1+j_2}{4}
+
\frac{3(m_1^2-m_2^2)}{j_1-j_2}.
\tag{19}
\]

After imposing this relation, the next coefficient of \(A\), after clearing
only live nonzero denominators, contains the factor
\[
\boxed{
E
=
j_1^2-j_2^2
+
12(m_1^2-m_2^2).
}
\tag{20}
\]

More precisely,
\[
[q^5]A=0
\quad\Longrightarrow\quad
E=0
\tag{21}
\]
because
\[
j_1j_2(j_1-j_2)\ne0.
\]

But (20) says
\[
\frac{3(m_1^2-m_2^2)}{j_1-j_2}
=
-\frac{j_1+j_2}{4}.
\]
Insert this into (19):
\[
\boxed{
r=0.
}
\tag{22}
\]

Hence
\[
G_i=rj_i^2=0,
\]
contrary to the live source-score condition.

Therefore
\[
\boxed{
r_1=r_2
\text{ cannot support a live common component when }j_1\ne j_2.
}
\tag{23}
\]

This also cleanly removes the normalized-row coherent branch which obstructs
the one-phase argument.

---

# Part III. Distinct normalized source rows force equal source midpoints

## 6. Eliminate the prescribed voltage \(W\)

Assume now
\[
r_1\ne r_2.
\]

After (18), the next two identities
\[
[q^5]A=0,
\qquad
[q^6]B=0
\]
are linear in \(W\).

Their resultant with respect to \(W\), after clearing nonzero constants, is
\[
\boxed{
16(j_1-j_2)(m_1-m_2)
S_1S_2L,
}
\tag{24}
\]
where
\[
S_i
=
j_i^2+4\kappa+12m_i^2
=
\frac{4G_i}{j_i},
\tag{25}
\]
and
\[
L
=
j_1^2j_2-j_1j_2^2
-4j_1\kappa-12j_1m_2^2
+4j_2\kappa+12j_2m_1^2.
\tag{26}
\]

But
\[
\boxed{
L=4j_1j_2(r_1-r_2).
}
\tag{27}
\]

On the present branch,

- \(j_1-j_2\ne0\);
- \(S_i\ne0\) because \(G_i\ne0\);
- \(L\ne0\) because \(r_1\ne r_2\).

Therefore (24) forces
\[
\boxed{
m_1=m_2=:m.
}
\tag{28}
\]

Moreover, because the coefficient of \(W\) is now nonzero, the same
coefficient equation uniquely fixes the candidate \(W\).

---

# Part IV. The common midpoint must be zero

## 7. Symmetric notation

Put
\[
s=j_1+j_2,
\qquad
d=j_1-j_2\ne0,
\]
and
\[
h=\kappa+3m^2.
\tag{29}
\]

Then
\[
S_i=j_i^2+4h.
\]

For common midpoint \(m\),
\[
r_1-r_2
=
\frac d4
\left(
1-\frac{4h}{j_1j_2}
\right).
\tag{30}
\]

Thus the branch \(r_1\ne r_2\) implies
\[
j_1j_2-4h\ne0.
\tag{31}
\]

After substituting the already-determined \(C,W\), normalize the
\(q^4\)-coefficient of \(A\) by the harmless factor \(d^3s\) when
\(s\ne0\), and call the result \(P\).  Normalize the corresponding
\(q^5\)-coefficient of \(B\) compatibly and call it \(Q\).

Direct expansion gives the exact difference
\[
\boxed{
Q-sP
=
6m
(j_1j_2-4h)
(j_1^2+4h)
(j_2^2+4h).
}
\tag{32}
\]

All three factors after \(m\) are nonzero by (25) and (31).

Hence if
\[
s\ne0,
\]
the common-component equations \(P=Q=0\) force
\[
m=0.
\]

If
\[
s=0,
\]
one must not divide by \(s\).  In that case the unnormalized
\(q^5\)-coefficient of \(B\) is directly a nonzero source-score factor times
\(m\), and again
\[
m=0.
\]

Therefore in all cases
\[
\boxed{
m_1=m_2=0.
}
\tag{33}
\]

So any remaining hypothetical common component must have two symmetric
source chords centered at the origin.

---

# Part V. The symmetric source candidates are contradictory

## 8. First subcase: \(s=0\)

Suppose
\[
j_2=-j_1=: -j.
\]

The already-fixed coefficient equations give
\[
C=-1,
\]
and the next nontrivial coefficient is
\[
[q^3]A
=
\text{(nonzero scalar)}
\,
(j^2+4\kappa)
(5j^2-12\kappa).
\tag{34}
\]

The source score is live, so
\[
j^2+4\kappa\ne0.
\]

Thus a common component would require
\[
\kappa=\frac5{12}j^2.
\tag{35}
\]

After imposing (35) and the previously fixed voltage value, the next
coefficient is
\[
\boxed{
[q^1]A
=
\frac49j^6\ne0.
}
\tag{36}
\]

Contradiction.

Hence no common component exists with
\[
s=0.
\]

---

## 9. Second subcase: \(s\ne0\)

Now assume
\[
m=0,
\qquad
s\ne0.
\]

After the earlier coefficient equations, let the normalized next
coefficients be \(P_8,Q_8\).  Their exact difference factors as
\[
\boxed{
Q_8-P_8
=
6
(s^2-d^2-16\kappa)
(d^2+16\kappa+3s^2)
\bigl((s-d)^2+16\kappa\bigr)
\bigl((s+d)^2+16\kappa\bigr).
}
\tag{37}
\]

The first factor is
\[
s^2-d^2-16\kappa
=
4(j_1j_2-4\kappa),
\]
which is nonzero by \(r_1\ne r_2\) with \(m=0\).

The last two factors are
\[
4(j_2^2+4\kappa),
\qquad
4(j_1^2+4\kappa),
\]
which are nonzero source-score factors.

Therefore a common component forces
\[
\boxed{
d^2+16\kappa+3s^2=0.
}
\tag{38}
\]

Substitute (38) into the preceding \(q^4\)-coefficient.  It reduces to
\[
\boxed{
-\frac1{16}
s^2(s-d)(s+d)
(d^2+23s^2).
}
\tag{39}
\]

The factors
\[
s,\quad s-d=2j_2,\quad s+d=2j_1
\]
are nonzero, so
\[
\boxed{
d^2+23s^2=0.
}
\tag{40}
\]

One coefficient later, after imposing (38), the numerator contains
\[
\boxed{
d^5s^5(s-d)(s+d)
(d^2+15s^2)
(29d^2+91s^2).
}
\tag{41}
\]

Using (40),
\[
d^2+15s^2=-8s^2,
\]
and
\[
29d^2+91s^2
=
-576s^2.
\]

The active primes satisfy
\[
p\equiv11\pmod{12},
\]
so \(p>3\).  Hence
\[
-8,\ -576\ne0\pmod p,
\]
and every remaining factor in (41) is nonzero.

Contradiction.

Therefore no common component exists with
\[
s\ne0.
\]

Together with Section 8,
\[
\boxed{
r_1\ne r_2
\text{ also admits no live common component.}
}
\tag{42}
\]

---

# Part VI. Bézout bound and completed local theorem

## 10. Uniform unequal-gap fibre

The genuine weighted-voltage level has degree at most four in the physical
target coordinates.

The cleared one-character quotient-holonomy level has degree at most eight.

Sections 5--9 prove that for
\[
j_1\ne j_2
\]
they share no live positive-dimensional component.

Therefore Bézout gives
\[
\boxed{
\#\{d:
(\mathcal F_{12}(d),\mathcal W_{12}(d))=(C,W)\}
\le 32
}
\tag{43}
\]
over the residue field, after deleting the already-separated denominator,
zero-score, and zero-phase loci.

The usual critical-scale residue lifting contributes only \(M^{o(1)}\).

---

## 11. Complete source-pair classification with checkpoint 15

Combining this checkpoint with C08 checkpoint 15:

### Equal gaps
If
\[
j_1=j_2,
\]
then

- fixed \((j,G)\) source cells have size at most \(2\);
- otherwise every live joint target fibre has size at most \(7\).

### Unequal gaps
If
\[
j_1\ne j_2,
\]
every live joint target fibre has size at most \(32\).

Hence the complete generic local statement is
\[
\boxed{
\text{genuine weighted-voltage + physical one-character joint fibre}
=
M^{o(1)}
}
\tag{44}
\]
uniformly across all source-gap configurations.

This closes the exact algebraic successor in C02 checkpoint 44.

---

## 12. Regression

The standard-library exhaustive regression
\[
\texttt{experiments/c08\_unequal\_gap\_weighted\_voltage\_holonomy.py}
\]
(commit
\`b9f03a46affb4a94afc3fe2629af61d52a6479cb\`)
checks every nonzero
\[
\kappa\in\mathbf F_{11},
\]
every ordered pair of live source chords with
\[
j_1\ne j_2,
\]
and every live target chord.

For the exact pair
\[
\left(
\theta(c_2,d)/\theta(c_1,d),
\mathcal W(c_1,d)-\mathcal W(c_2,d)
\right),
\]
the observed maximum fibre is only
\[
4.
\]

The theorem uses the uniform algebraic bound \(32\).

---

## 13. Impact

C02's genuine multilevel fourth-trace route no longer has a local
common-component gap.

The remaining difficulty is **global proof order**, not local arithmetic:

- the actual weighted-voltage projector is physical;
- the actual single B09 character is physical;
- their joint target fibre is now \(M^{o(1)}\);
- C02's decorated-edge closing theorem therefore has its required local
  input.

What is not yet automatic is that a large positive common-boundary carrier
retains the physical character holonomy.  If the scalar inverse takes
absolute values/Cauchy before the character constraint is inserted, one
cannot impose the holonomy condition afterwards for free.

Thus the highest-value successor is now:

> rebuild the exact-level/common-boundary inverse with the **single physical
> character retained before positivity**, or prove an equivalent
> record-level shared-character \(TT^\ast\)/fourth-trace inequality.

Do not reopen the weighted-voltage/holonomy fibre geometry unless a concrete
denominator chart omitted above is found.
