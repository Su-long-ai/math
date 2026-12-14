# True raw zero: two higher readings simultaneously modulo prime powers

**PROVED.** This answers the prime-power question in
[the single-prime test](original-vector-projection-profile.md),
including a **simultaneous real restriction**. No upper bound on
the joint support and no scalar low-fold model is required.

Fix an integral cubic \(f\) of degree three, \(0\le\mu<1/2\),
and let \(X\subset[-M,M]\cap\mathbb Z\) have \(n\) points.
Use a height bound \(M=n^{2+\mu+o(1)}\) (pad to at least \(n^2\)).
Fix \(T=n^{\tau+o(1)}\ge1,\ 0\le\tau\le1-2\mu\). For \(s\) fixed,
let
\[
 H_s(T)=\{(\Delta_2,\Delta f):\ \Delta_1=0,\
         |\Delta_2|\le sM^2/T,\quad |\Delta f|\le sM^3/T\},
\]
where all three differences compare the **same two** ordered
\(s\)-words of roots; \(\Delta_1=0\) is integer equality.
Write \(P=n^{\beta+o(1)}\) for fixed \(\beta>0\). For every
fixed integer \(h\ge1\) and \(\epsilon>0\), there is a fixed
order \(s\) such that for almost all primes \(p\in[P,2P]\)
\[
 \boxed{\quad
 |H_s(T)\bmod p^h|\ \ge\
 n^{\min(2h\beta,\ 2-\mu-\tau+h\beta,\ 4-\mu-2\tau)-\epsilon}.
 \quad}                                                            \tag{1}
\]
The conclusion concerns a density-one good set, not the
power bound on exceptions of the \(h=1,T=1\) result. As usual the order for fixed loss does not depend on the
individual \(X\).

In particular at \(\mu=\tau=0,\ p\asymp n\), there are at
least \(n^{4-\epsilon}\) joint readings modulo **\(p^2\)**.
Whenever \(h\beta\le2-\mu-\tau\), at the cost of a bounded
increase of order each **primitive** linear functional on the
two residues can be set to zero while retaining at least
\(n^{h\beta-\epsilon-o(1)}\) different complementary values.
Indeed complete the functional to an invertible matrix over
\(\mathbb Z/p^h\mathbb Z\), take a largest first-coordinate fibre
and subtract one representative. This is uniform even for a
functional chosen after \(p\). Only the raw coordinate has been
set to zero as an **integer**.

## Proof

The two inputs to the [planar prime-power theorem](../notes/original-planar-prime-powers.md)
and its [direction lift](../notes/original-planar-prime-powers-lift.md)
are the following, at sufficiently large common fixed order \(u\)
and arbitrarily small fixed loss \(\xi>0\):
\[
 \begin{aligned}
 |H_u(T)| &\ge n^{4-\mu-2\tau-\xi},\\
 |H_u(T)/V| &\ge n^{2-\mu-\tau-\xi}
                       &&\text{for every rational line }V .
 \end{aligned}                                                      \tag{2}
\]
For the first, [the six-letter argument here](original-vector-projection-profile.md#proof)
uses [Wooley, Theorem 1.1](https://arxiv.org/pdf/1708.01220)
at \(s=6\) for \((x,x^2,f(x))\), with nonzero Wronskian,
to obtain \(n^{6-o(1)}\) different triples. In the largest
integer raw fibre at least \(n^{4-\mu-o(1)}\) remain.
Partition the higher readings into \(O_f(T^2)\) boxes of widths
\(M^2/T,M^3/T\) and subtract in the largest box.

For the second, if the quotient is not injective, its direction
is a nonzero actual difference. Thus use an integral normal
\((a,b)\) of height at most \(n^{12}\) at any fixed order.
The case of an injective quotient follows from the first line.
Suppose first \(\tau<1-2\mu\). Put \(W=\lfloor M/T\rfloor\)
and apply [the summed prime tables](../notes/original-summed-prime-translations.md)
with pitch \(1\), chord length \(W\), \(\sigma=n^2/M\).
Indeed \(W\ge n^{1+\eta}\sigma^{-3}\) for some fixed
\(\eta>0\), and \(W\sigma^2=n^{2-\mu-\tau+o(1)}\).
For \(b\ne0\) use the genuine cubic \(ax^2+bf(x)\) there;
the order at fixed loss can be uniform over this fixed
coefficient height exponent. All its witnesses are signed
comparisons of boundedly many actual short chords. Each chord
has square and original score differences of size
\(O_f(M^2/T),O_f(M^3/T)\), regardless of the normal. Thus
their lifts are in \(H_u(T)\), padding with identical roots
to meet the real bounds.

For \(b=0\) there is one point to check: the square argument
does not always give comparisons in the short-chord alphabet.
The repeated-gap and the prime-table growth branches do,
since each compares actual chords of length at most \(W\).
The remaining branch uses two pairs with the same sum \(l\)
and gaps \(g,g'\le W\). Their square and original score
differences are, writing \(f(x)=A x^3+B x^2+C x+E\),
\[
                     v=(g^2-g'^2)/2,\qquad
                     (3Al/2+B)v .
\]
These are still \(O(M^2/T^2), O_f(M^3/T^2)\) respectively.
The same padding works. This proves (2) with the common order,
since \(12\) was fixed independently of that order.

At the endpoint \(\tau=1-2\mu\) use first
\(T_0=n^{1-2\mu-\alpha}\) with small fixed \(\alpha>0\).
For each normal retain one actual lift per projected value.
Partition the lifts into \(O_{u,f}((1+T/T_0)^2)\) smaller boxes
and subtract a base in a largest one. All retained projected
values stay distinct. The resulting net exponent loss is at most
\(\alpha+o(1)\) in addition to the earlier fixed slack. Taking
both small enough gives (2). The same fixed coefficient-height
argument applies to any line arising at the final order.

Finally \(H_s(T)\) increase with \(s\) and
\(H_s(T)+H_s(T)\subset H_{2s}(T)\).
Apply the [uniform prime version](../notes/original-planar-prime-powers-lift.md#5-a-uniform-fixed-loss-version-for-primes)
at loss much smaller than \(\epsilon/\beta\), with the fixed
height exponent chosen before the orders. Among sufficiently
many successive dyadic orders starting at \(u\) one has
\(|H_{2j}(T)|\le P^\kappa |H_j(T)|\), by the polynomial
height bound. The number of orders needed is fixed, independently
of \(X\), since the cumulative logarithmic increase is bounded
in base \(P\). Apply the theorem to \(A=H_j(T)\), using (2)
and taking \(\xi\) sufficiently small, and enlarge to the last
fixed order. This proves (1).

For integers the low-growth theorem also gives (1) at **any
order tending to infinity**, by choosing a sufficiently slowly
growing smaller order with subpower doubling by the same dyadic
argument. Equivalently one can prescribe an arbitrary fixed
positive exceptional fraction and choose a sufficiently large
fixed order for that fraction. We have not used an interchange
of these two quantifiers for integers.

## Boundary and next test

A full pair of residues still does not lift a modular zero to an
integer zero. Let \(B=n^2\) and
\(K=\{(i+Bj,i):0\le i,j<B\}\). At every modulus \(m\)
coprime to \(B\), the image has size \(\min(B,m)^2\).
At every fixed signed order a genuine zero first sum leaves only
boundedly many second values, by the carry equation. This is a
synthetic inference check, not a true cubic example.
The [finite tests](../experiments/original_planar_prime_powers.py)
also use actual cubic data and the fifth-scale dilation.

**Next falsifiable step.** At critical height, if the integer
square-zero fibre has no power growth at any fixed order, the
joint support may look like a graph on an expanded square axis.
Can the joint lower bound at \(T=n^{1-o(1)}\), with *the same*
residue representatives and true leading coefficients, force
an additional integer score value family when the roots are
partitioned simultaneously by raw residue and real position?
The arbitrary-input scalar eighth-moment estimate remains **OPEN**.
