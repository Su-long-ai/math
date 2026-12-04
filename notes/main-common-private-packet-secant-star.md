# Common private-divisor packet on a hard secant star

**Status: PROVED selector-compression / composite-modulus bridge. Scalar eighth remains OPEN.**

This note combines the fresh-denominator reductions with the bidirectional
fresh-radical theorem on
\`research/multi-prime-entropy-denominator\`.
It supplies the first genuinely common modulus on a multi-record secant
star, rather than choosing a new prime vector separately on every edge.

Work on one exact nonzero level \(t\).  A true row is denoted
\[
E=(d_E,Q_E),\qquad \rho_E=Q_E/d_E,\qquad d_E\ne0.
\]
For two distinct rows with \(d_E\ne d_F\), write the exact true secant
\[
s(E,F)=\frac{\rho_E-\rho_F}{d_E-d_F}.
\]

All rows, weights, roles and exact lifts are the original physical ones.

---

## 1. The full private prime-power packet

For an ordered pair \(E\to F\), define
\[
\boxed{
B_E(F)
:=
\prod_{\substack{p^a\Vert |d_F|\\ p\nmid 2t\,d_E}}p^a.
}
\tag{1}
\]

Thus \(B_E(F)\) keeps the **full** \(p\)-adic block of the companion
ordinary defect whenever that prime is absent from both the exact level and
the anchor defect.

Its squarefree radical is exactly the directional fresh radical used in
\`support-bidirectional-fresh-radical-forces-large-secant-denominator.md\`:
\[
\operatorname{rad}B_E(F)
=
\prod_{\substack{p\mid d_F\\p\nmid2t\,d_E}}p.
\tag{2}
\]

Consequently, on the hard branch of that theorem,
\[
\operatorname{rad}B_E(F)>R
\quad\Longrightarrow\quad
\boxed{B_E(F)>R.}
\tag{3}
\]

The packet is intrinsic to the two literal row defects; no external prime
bank is involved.

---

## 2. The packet divides the reduced secant denominator with full exponent

Fix \(p^a\Vert B_E(F)\).  Then
\[
p^a\Vert d_F,\qquad p\nmid 2t\,d_E.
\]
The Newton identity
\[
\gcd(d_F,Q_F)\mid2t
\]
gives
\[
p\nmid Q_F.
\]
Also \(p\nmid d_E\), hence
\[
p\nmid d_E-d_F.
\]

The reduced denominator of \(\rho_F\) therefore has exact \(p\)-valuation
\(a\), while \(\rho_E\) is \(p\)-integral.  Thus
\[
v_p(\rho_E-\rho_F)=-a,
\]
and division by the \(p\)-unit \(d_E-d_F\) leaves the same pole order:
\[
v_p(s(E,F))=-a.
\]

Hence the reduced positive secant denominator \(z(E,F)\) satisfies
\[
\boxed{
B_E(F)\mid z(E,F).
}
\tag{4}
\]

This is the full prime-power version of the fresh-radical divisibility.

---

## 3. Exact composite-modulus secant formula

Put
\[
B=B_E(F),
\qquad
m_F=d_F/B.
\]
By construction
\[
\gcd(B,2t\,d_E\,m_F)=1.
\tag{5}
\]
The Newton identity also gives
\[
\gcd(B,Q_F)=1.
\tag{6}
\]

Using
\[
s(E,F)
=
\frac{Q_Ed_F-Q_Fd_E}
     {d_Ed_F(d_E-d_F)},
\]
multiply by \(B\):
\[
B\,s(E,F)
=
\frac{Q_Ed_F-Q_Fd_E}
     {d_E m_F(d_E-d_F)}.
\tag{7}
\]

Every denominator in (7) is a unit modulo \(B\).  Since
\[
d_F\equiv0\pmod B,
\qquad
d_E-d_F\equiv d_E\pmod B,
\]
we obtain the exact projective congruence
\[
\boxed{
B\,s(E,F)
\equiv
-\frac{Q_F}{m_F\,d_E}
\pmod B.
}
\tag{8}
\]

Here \(B\,s(E,F)\) is \(B\)-integral by (4), and the right side is a
well-defined unit modulo \(B\).

Thus, once the companion \(F\) and one common private packet \(B\) are
fixed, the normalized true secant to an anchor \(E\) is simply a fixed
unit times
\[
d_E^{-1}\pmod B.
\]

This is a multi-record relation, not a per-edge CRT decoder.

---

## 4. The same packet carries the companion moment identity

Write the physical companion as
\[
F=(a,v;b,u),
\qquad
S_F=a+v,\qquad
Z_F=b+u.
\]
Because \(B\mid d_F=S_F-Z_F\),
\[
S_F\equiv Z_F\pmod B.
\]

Every prime factor of \(B\) is absent from \(2t\); in particular neither
\(2\) nor \(3\) can occur.  Reducing the exact cubic level and using
\[
x^3+y^3=(x+y)^3-3xy(x+y)
\]
gives, prime-power block by prime-power block and hence modulo \(B\),
\[
\boxed{
3S_FQ_F\equiv2t\pmod B.
}
\tag{9}
\]

In particular
\[
\gcd(B,S_FQ_F)=1.
\tag{10}
\]

The peer four-crossing identity likewise gives
\[
\boxed{
4K_F\equiv Q_F^2\pmod B.
}
\tag{11}
\]

So the common packet simultaneously controls the normalized secant and a
true one-row moment carrier.

---

## 5. Selector compression: a fixed target row has only subpower many packets

Now fix the complete companion row \(F\) and let the anchor \(E\) vary.

For each prime power \(p^a\Vert d_F\), formula (1) either includes the
**entire block** \(p^a\) or excludes it.  Therefore
\[
\#\{B_E(F):E\}
\le
2^{\omega(d_F)}
\le
\tau(|d_F|)
=
M^{o(1)}.
\tag{12}
\]

This remains true after every physical row, endpoint, prime, lift or
projection-order restriction, since those only delete anchors.

Let \(\mathcal G\) be any nonnegative weighted family of oriented edges
\(E\to F\) on this exact level.  Partition the incoming edges of each
target \(F\) by \(B_E(F)\), and retain a packet class of maximal total
edge weight.  Equation (12) yields a retained subfamily
\[
\mathcal G_*
\]
with
\[
\boxed{
w(\mathcal G_*)\ge M^{-o(1)}w(\mathcal G),
}
\tag{13}
\]
such that for every target row \(F\) there is one fixed integer \(B_F\)
for which
\[
\boxed{
B_E(F)=B_F
\quad
\text{on every retained incoming edge }E\to F.
}
\tag{14}
\]

No edge weight is changed.  In particular the original reciprocal-row
weights and outer normalization survive exactly.

If \(\mathcal G\) lies on the bidirectional hard-fresh branch with
\[
\operatorname{rad}B_E(F)>R,
\]
then every retained star satisfies
\[
\boxed{B_F>R.}
\tag{15}
\]

This is the desired quantifier reversal at star level:
\[
\forall(E,F)\ \exists B_{E,F}
\quad\rightsquigarrow\quad
\forall F\ \exists B_F\ \forall E\in N_*(F).
\]

---

## 6. Bounded fibre of the normalized secant residue inside one star

Fix a retained star \((F,B_F)\).
By (8),
\[
B_Fs(E,F)\pmod{B_F}
\]
determines
\[
d_E\pmod{B_F}
\]
bijectively among units.

For one prescribed residue class \(d_E\equiv r\pmod{B_F}\), the
polynomial-height defect interval contains
\[
O\!\left(1+\frac{M}{B_F}\right)
\]
possible exact integer defects, up to a fixed model-dependent height
constant.

For every fixed exact defect, the all-curves moment-plane vertical-line
receiver gives at most
\[
M^{o(1)}n
\]
physical rows at level \(t\).

Therefore
\[
\boxed{
\#\left\{
E:
B_Fs(E,F)\equiv\xi\pmod{B_F}
\right\}
\le
M^{o(1)}n
\left(1+\frac{M}{B_F}\right).
}
\tag{16}
\]

This is a genuine common-modulus codegree theorem.  It does not by itself
close the critical-height regime when \(B_F\ll M/n\), but it identifies
the exact scale at which the composite packet starts paying directly.

---

## 7. Relation to the prime-selector obstruction

The adversarial verifier correctly rules out the implication
\[
\forall p\ \exists\text{ rich carrier depending on }p
\Longrightarrow
\exists\text{ one common rich carrier}.
\]

The present construction does not make that mistake.  The modulus \(B_F\)

* is defined from the literal target defect \(d_F\);
* has only divisor-many possible values as the anchor varies;
* is frozen **before** using (8) on the retained star;
* acts on the same physical incoming row set with the same original
  weights.

Hence the next incidence/operator theorem may legally work star-by-star
with one common composite modulus \(B_F\).  There is no polynomial
prime-selector entropy left inside a retained star.

---

## 8. Canonical successor

After the already-paid small/close denominator branches, a fixed-power hard
population may now be reduced, at subpower cost, to weighted stars satisfying
\[
\boxed{
\begin{array}{l}
B_F>R,\\
B_F\mid d_F,\qquad \gcd(B_F,2t\,d_E)=1
\quad(E\in N_*(F)),\\
B_Fs(E,F)\equiv -Q_F(m_Fd_E)^{-1}\pmod{B_F},\\
3S_FQ_F\equiv2t\pmod{B_F}.
\end{array}
}
\tag{17}
\]

The live problem is therefore no longer “price an adaptive vector of prime
names.”  It is:

> pay a weighted family of physical secant stars carrying one large
> target-attached composite modulus, with reciprocal-defect normalized
> secant residues.

Three legal successors are now sharply separated:

1. a composite-modulus large-sieve / incidence estimate on the stars;
2. a two-star theorem using independent packets to reconstruct an exact
   anchor defect;
3. a structural inverse showing that a star saturating (16) lies on an
   already-paid bounded-degree exact carrier.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
