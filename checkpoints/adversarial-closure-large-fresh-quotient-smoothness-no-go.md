# Adversarial closure verifier — a large fresh quotient need not contain a polynomial-scale fresh prime

**Audited branches:** \`research/global-secant-code-pricing\` and
\`research/multi-prime-entropy-denominator\`.

**Status:** exact arithmetic no-go for a proposed handoff from the large-fresh-denominator branch to prime-field incidence.  The scalar eighth estimate remains OPEN.

The global-pricing branch correctly defines, for an anchor row \(R\) with reduced denominator \(w\) and a companion \(R'\),

\[
r_*(R\to R')
=
\frac{|d'|}
{\gcd(|d'|,\,2|t|w)}.
\tag{1}
\]

A fixed value of \(r_*\) is enough for the denominator receiver, and the surviving hard branch may have a polynomially large new denominator quotient.

The verifier point is:

\[
\boxed{
r_*\ge n^\varepsilon
\not\Rightarrow
\exists\,p\mid r_*:\ p\ge n^c
}
\]

for any fixed \(c>0\).

So the fresh-prime incidence route covers only a **rough** subbranch.

---

## 1. Exact smooth extremizer at the arithmetic interface

Fix

\[
t=1,\qquad w=1.
\]

Choose distinct odd primes

\[
p_1<p_2<\cdots<p_k
\]

all at most \(C\log n\), with

\[
d'
=
\prod_{j=1}^k p_j
\asymp n^\varepsilon.
\tag{2}
\]

Such a choice is available for fixed small \(\varepsilon>0\): the product of the primes up to \(y\) is \(e^{(1+o(1))y}\), so taking \(y\asymp\varepsilon\log n\) gives polynomial size.

Take an arithmetic row datum with

\[
Q'=1.
\]

Then

\[
\gcd(d',Q')=1\mid2t,
\tag{3}
\]

so this datum obeys the only gcd restriction used by the denominator receiver.

Because \(2|t|w=2\) is coprime to \(d'\),

\[
\boxed{
r_*=d'\asymp n^\varepsilon.
}
\tag{4}
\]

But every prime divisor of \(r_*\) satisfies

\[
\boxed{
p\ll\log n=n^{o(1)}.
}
\tag{5}
\]

Thus the implication

\[
\text{large fresh quotient}
\Longrightarrow
\text{one root-scale or polynomial-scale fresh prime}
\]

is false from the current arithmetic inputs alone.

This is an interface countermodel, not a claim that every such \((d',Q')\) is realized by a physical cubic row.

---

## 2. The same obstruction exists for the asymmetric denominator packet

Write the two row denominators as \(w,w'\) and let

\[
\mathcal A(w,w')
=
\prod_{\ell:\,v_\ell(w)\ne v_\ell(w')}
\ell^{\max(v_\ell(w),v_\ell(w'))}.
\]

The entropy branch proves

\[
\mathcal A(w,w')\mid z,
\]

where \(z\) is the reduced secant denominator.

A polynomially large value of \(\mathcal A\) can likewise be assembled from many small prime powers.

Therefore

\[
\boxed{
\mathcal A\ge n^\varepsilon
\not\Rightarrow
\text{a polynomial-scale prime-field mark}.
}
\tag{6}
\]

The p-adic packet and the prime-field bank are different resources.

---

## 3. Rough / smooth split is mandatory

Fix a threshold \(Y\).

Every large fresh quotient \(r_*\) belongs to exactly one of:

### Rough branch

There exists

\[
p\mid r_*,
\qquad
p>Y.
\]

Then the fresh-prime carrier is available.  If \(p\nmid2tw\), one obtains the genuine vertical modular condition discussed in the previous verifier note; for excess prime powers at a prime already dividing \(2tw\), a p-adic valuation version is needed.

### Smooth branch

Every prime divisor of \(r_*\) is at most \(Y\).

Then no finite-field theorem at a polynomial prime scale can be invoked merely from the size of \(r_*\).

The proof must instead use:

- multiplicative entropy of the exponent vector;
- p-adic / prime-power structure;
- a smooth-number count;
- a GCD-spectrum inverse;
- or a multi-record relation which converts many small factors into a new primitive integer.

Skipping this split silently assumes a large prime factor that need not exist.

---

## 4. Prime powers create a second subcase even inside the roughness language

The quotient \(r_*\) measures **excess valuation**, not merely a new prime.

A large factor can be

\[
p^e
\]

where \(p\mid2tw\) already, but \(d'\) contains a larger \(p\)-adic valuation than the anchor-controlled integer.

Such an excess prime power does not satisfy

\[
p\nmid2tw.
\]

Therefore the earlier fresh-prime modular statement

\[
p\mid d',
\qquad p\nmid2tw
\]

does not cover it.

A valid successor must distinguish

\[
\boxed{
\text{new prime support}
\quad\text{from}\quad
\text{new p-adic depth}.
}
\tag{7}
\]

Prime-field incidence sees the first.  The second requires a prime-power or lattice/p-adic argument unless another physical coordinate removes the common \(p\)-factor.

---

## 5. A small-prime smooth menu is only automatically cheap at a genuinely subpolynomial threshold

There is one useful elementary regime.

If every prime divisor of \(r_*\) lies below

\[
Y=(\log n)^\alpha
\]

with a fixed \(0<\alpha<1\), then a crude exponent-vector count is already subpower.

Indeed there are

\[
\pi(Y)=n^{o(1)}
\]

available primes, and every exponent is \(O(\log n)\).  Hence the number of possible exponent vectors is

\[
(\log n)^{\pi(Y)}
=
\exp(o(\log n))
=
n^{o(1)}.
\tag{8}
\]

Since \(r_*\) has polynomial height, the set of possible \(Y\)-smooth values is therefore \(n^{o(1)}\).

A global **preselected** menu of all such very-smooth \(r_*\)-values is subpower and can be sent to the fixed-\(r_*\) denominator receiver.

So the genuinely hard smooth branch begins above polylogarithmic scales, not at the constant primes.

This does not handle \(Y=n^{o(1)}\) in general; one must not extrapolate (8) to arbitrary subpolynomial \(Y\).

---

## 6. Relation to the GCD-spectrum reduction

The global-pricing branch proves that multiplicatively close denominator pairs are already fifth-scale using the critical GCD-matrix bound.

That is compatible with the present obstruction.

The GCD theorem controls

\[
\Delta
=
\frac{ww'}{\gcd(w,w')^2}.
\]

A surviving edge can have large \(\Delta\) and a large directed quotient, while that quotient remains smooth.

Therefore

\[
\boxed{
\Delta\text{ large}
\not\Rightarrow
\text{polynomial-scale fresh prime}.
}
\tag{9}
\]

The GCD-spectrum theorem removes a close branch; it does not perform a roughness decomposition of the far branch.

---

## 7. Weight and fibre-to-global audit

A fixed \(r_*\) value has a small per-anchor receiver.

That does not by itself pay a smooth family with many different \(r_*\)-values.

Conversely, counting possible prime factors one edge at a time does not give a global weight saving unless the factor labels recur on the same physical carrier or come from a sufficiently small previsible menu.

Thus the smooth branch is another instance of the project's central guardrail:

\[
\boxed{
\text{small fibre}
\ne
\text{small image}.
}
\tag{10}
\]

Original row weights still have to be retained when a smooth-value menu or p-adic packet is globalized.

---

## 8. Consequence for the incidence route

The fixed-prime vertical carrier theorem is useful only after one proves that a power fraction of the hard fresh quotient is carried by sufficiently large **prime support**.

The current large-\(r_*\) statement does not prove this.

Therefore the incidence handoff must be written as a trichotomy:

\[
\boxed{
\begin{array}{ll}
\text{(A)} & \text{rough new-prime branch;}\\
\text{(B)} & \text{deep prime-power branch;}\\
\text{(C)} & \text{many-small-primes smooth branch.}
\end{array}
}
\tag{11}
\]

Only (A) immediately produces a prime-field vertical carrier.

---

## 9. Verifier verdict

**SURVIVES**

- exact fresh quotient \(r_*\);
- fixed-\(r_*\) denominator receiver;
- GCD-spectrum payment of multiplicatively close row denominators;
- rough fresh-prime modular carrier when a genuinely new prime is present.

**FALSE SHORTCUT**

\[
\boxed{
r_*\ge n^\varepsilon
\Longrightarrow
\exists p\mid r_*:\ p\ge n^c
}
\]

for some fixed \(c>0\).

A product of \(O(\log n)\)-scale primes gives an explicit arithmetic extremizer.

**LIVE P0**

Split the large-fresh-quotient residual into rough, deep-prime-power, and smooth-many-prime sectors.  Pay the very-smooth subpolylogarithmic menu directly; attack the remaining smooth/p-adic sectors by a multiplicative inverse theorem or by a multi-record primitive determinant that is not swallowed by the row defect.

The unrestricted scalar eighth estimate remains OPEN.
