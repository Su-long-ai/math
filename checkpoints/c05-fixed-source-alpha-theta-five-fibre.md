# C05 checkpoint 07 — fixed source, voltage ratio and shared B09 quotient phase have at most five target residues

**Status: PROVED global-target-row fibre + unrestricted-target-row double Plancherel. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

The newest main-line shared-character × voltage theorem retains one source
row \(g\) and one modular crossed level \(\delta\), hence one target row.
Its fixed-row cell bound is \(12\).

That row restriction is unnecessary.

On the generic depressed-cubic chart, fix only

- one physical source chord \(c\);
- the voltage/gap ratio
  \[
  \alpha=\frac{j(c)}{j(d)};
  \]
- the **actual one-character B09 quotient phase**
  \[
  \theta(c,d)=\frac{\lambda(c,d)}{\mu(c,d)}.
  \]

Then the target chord \(d\), **across all target rows**, has at most five
finite-field residue realizations.

Consequently the physical shared-character × voltage double-Plancherel
estimate upgrades from a fixed-row bound
\[
12/p
\]
to an unrestricted-target-row bound
\[
\boxed{5/p}
\]
for every fixed physical source chord, up to the standard \(M^{o(1)}\)
physical lift multiplicity.

Direct sum over all source chords is legitimate because the source chord is
retained as an orthogonal Hilbert coordinate.  Thus the B09 spectral
transform itself no longer requires a target-row/direct-sum placement.

Together with checkpoint 06, the only remaining placement issue is how this
one-transition source-chord square function is inserted into the full
two-transition covariance coefficient with the original
\(1/(N_gN_h)\) normalization.

## 1. Midpoint-gap coordinates

Work over a good prime field with
\[
P_\kappa(X)=X^3+\kappa X,
\qquad p>3.
\]

Fix a source chord
\[
c=(x,y)
=
\left(m+\frac j2,m-\frac j2\right),
\qquad j\ne0.
\]
Its row is
\[
g=P(x)-P(y)
=
\frac j4
\left(j^2+4\kappa+12m^2\right).
\]
Put
\[
\boxed{
G:=j^2+4\kappa+12m^2.
}
\tag{1}
\]
The live source-row chart has \(jG\ne0\).

Write a target chord as
\[
d=(z,w)
=
\left(n+\frac d2,n-\frac d2\right),
\qquad d\ne0.
\]

Fixing
\[
\alpha=\frac jd
\]
with the source fixed determines the target gap \(d\) uniquely in
\(\mathbf F_p^\times\).  The voltage branch excludes \(\alpha=1\).

Thus, after voltage Parseval, the only remaining target variable is the
midpoint \(n\).

## 2. First B09 phase as a quadratic in the target midpoint

The target row is
\[
h=P(z)-P(w)
=
\frac d4
\left(d^2+4\kappa+12n^2\right).
\]

The nonzero-level first B09 phase is
\[
\lambda
=
\frac jd\frac hg-\frac dj.
\]

After substituting the midpoint-gap formulas,
\[
\boxed{
\lambda(n)
=
\frac{L(n)}{jG},
}
\tag{2}
\]
where
\[
\boxed{
L(n)
=
12jn^2
+
d^2j-dj^2-4d\kappa-12dm^2+4j\kappa.
}
\tag{3}
\]

Hence \(L\) is a genuine quadratic with leading coefficient \(12j\).

## 3. Second B09 phase

Put
\[
\rho=P(z)-P(x),
\qquad
\delta=g-h,
\qquad
\beta=\frac{z-x}{w-y}.
\]
On the generic crossed chart all displayed denominators are nonzero and
\[
\mu
=
\beta\left(1+\frac{\delta}{\rho}\right)-\beta^{-1}.
\]

Direct simplification gives
\[
\boxed{
\mu(n)
=
\frac{2A(n)}
{C(n)B(n)},
}
\tag{4}
\]
where
\[
\boxed{
C(n)=d-j-2m+2n,
}
\tag{5}
\]
\[
\boxed{
\begin{aligned}
B(n)
={}&
d^2+dj+2dm+4dn+j^2+4jm+2jn\\
&+4\kappa+4m^2+4mn+4n^2,
\end{aligned}}
\tag{6}
\]
and
\[
\boxed{
\begin{aligned}
A(n)
={}&
d^3+4d\kappa+8dm^2+8dmn-4dn^2\\
&-j^3-4j\kappa+4jm^2-8jmn-8jn^2.
\end{aligned}}
\tag{7}
\]

Thus \(A\) has degree at most two, \(C\) degree one, and \(B\) degree two
in \(n\).

The lane \(\mu=0\) is already separately paid in the current proof
architecture.  We work on \(\lambda\mu\ne0\).

## 4. Fixed quotient phase gives a genuine quintic

Fix one nonzero shared-character quotient value
\[
\vartheta
=
\frac{\lambda}{\mu}.
\]

Every physical target solution satisfies
\[
\boxed{
F_\vartheta(n)
:=
L(n)C(n)B(n)
-
2\vartheta\,jG\,A(n)
=
0.
}
\tag{8}
\]

No division is used in (8).

The first product has degree
\[
2+1+2=5.
\]
Its leading coefficient is
\[
(12j)(2)(4)=96j.
\]
The second term has degree at most two.  Therefore
\[
\boxed{
[n^5]F_\vartheta=96j\ne0.
}
\tag{9}
\]

So \(F_\vartheta\) is a genuine polynomial of degree exactly five for
**every** fixed source chord, fixed target gap and fixed quotient phase on
the live chart.

Consequently
\[
\boxed{
\#\{n\in\mathbf F_p:
\theta(c,d)=\vartheta,\;
j(d)=d
\}
\le5.
}
\tag{10}
\]

Because the target gap is already fixed by \(\alpha\), each midpoint gives
one ordered residue chord.  Hence
\[
\boxed{
\#\{d:
c,\alpha,\theta(c,d)
\text{ fixed and B09-generic}
\}
\le5.
}
\tag{11}
\]

At the critical physical scale the usual \(M/p=M^{o(1)}\) lift convention
changes \(5\) only by a subpower factor.

## 5. Unrestricted-target-row double Plancherel

Let \(a_{c,d}\) be arbitrary Hilbert-valued coefficients on the generic
physical chart.  Do **not** fix the target row.

For the one actual multiplicative character \(\chi\) and voltage frequency
\(\xi\), define
\[
\boxed{
B_{\chi,\xi}(c)
=
\sum_d
a_{c,d}\,
\chi(\theta(c,d))\,
e_p\!\left(
\frac{\xi}{\alpha(c,d)-1}
\right).
}
\tag{12}
\]

### Voltage Parseval

For fixed \(c\), the map
\[
\alpha\mapsto(\alpha-1)^{-1}
\]
is injective on the live voltage chart.  Therefore
\[
\sum_\xi
\|B_{\chi,\xi}(c)\|^2
=
p
\sum_\alpha
\left\|
\sum_{d:\alpha(c,d)=\alpha}
a_{c,d}\chi(\theta(c,d))
\right\|^2.
\tag{13}
\]

### Actual shared-character Plancherel

Sum (13) over all multiplicative characters.  Character orthogonality gives
\[
\boxed{
\sum_{\chi,\xi}
\|B_{\chi,\xi}(c)\|^2
=
p(p-1)
\sum_{\alpha,\vartheta}
\left\|
\sum_{\substack{d:\\
\alpha(c,d)=\alpha\\
\theta(c,d)=\vartheta}}
a_{c,d}
\right\|^2.
}
\tag{14}
\]

By (11), every physical cell has multiplicity at most \(5M^{o(1)}\).
Cauchy inside each cell yields
\[
\boxed{
\sum_{\chi,\xi}
\|B_{\chi,\xi}(c)\|^2
\le
5M^{o(1)}p(p-1)
\sum_d\|a_{c,d}\|^2.
}
\tag{15}
\]

Normalize exactly as in the main shared-character × voltage theorem:
\[
\widetilde B_{\chi,\xi}
=
\frac{B_{\chi,\xi}}
{p\sqrt{p-1}}.
\]
Then
\[
\boxed{
\sum_{\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{5M^{o(1)}}p
\sum_d\|a_{c,d}\|^2.
}
\tag{16}
\]

## 6. Direct sum over every source row

The source chord \(c\) is retained in (16).  It is not copied into different
Hilbert coordinates.

Therefore one may sum (16) over **all** physical source chords, across all
original source rows:
\[
\boxed{
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{5M^{o(1)}}p
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{17}
\]

No target-row \(h\), row difference \(\delta\), or normalized modular level
\(q=\delta/g\) is fixed in (17).

At
\[
p=n^{2+o(1)},
\]
the squared-energy gain is
\[
\boxed{
n^{-2+o(1)}.
}
\tag{18}
\]

## 7. Relation to the previous fixed-row theorem

The previous main theorem used:

\[
\text{fixed }(g,\delta)
\to
\alpha\text{ fixed}
\to
\lambda\text{ fixed}
\to
\theta\text{ fixed}
\to
\mu\text{ fixed}
\to
\text{C08 fibre }\le12.
\]

The new theorem uses a shorter chain:

\[
\boxed{
c\text{ fixed}
\to
\alpha\text{ fixed}
\to
d\text{ fixed}
\to
\theta\text{ fixed}
\to
\text{midpoint quintic}
\to
\#d_{\rm target}\le5.
}
\tag{19}
\]

It therefore removes the target-row restriction rather than merely
improving the constant.

## 8. Remaining integration task

Checkpoint 06 already proves that the exact record level may be Fourier
transformed in the genuine integer carry coordinate and carried through the
paired-B09 transform without loss.

Equation (17) now removes the cross-target-row placement inside one crossed
transition.

The remaining global typing task is narrower:

> write the full two-transition covariance coefficient as an
> analysis/synthesis composition in which one crossed transition is fed to
> (17), while the opposite transition, original \(1/(N_gN_h)\), exact lifts
> and A02 labels remain in the Hilbert coefficient vector with no extra
> source-copy map.

If that factorization is exact, the local/global B09 placement gap is
closed at the exponent level.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
