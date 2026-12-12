# Small true score folds force nearly minimal ordinary raw energy

**The scalar cubic eighth target is OPEN.** The mechanism below puts a new restriction on a genuine near-six inverse core of the [integer moment-ratio argument](https://github.com/Su-long-ai/math/blob/6fdc1c5f63f6af853c56cfb83d1cfff360a250c6/checkpoints/original-short-bohr-rank-and-single-log-eighth-saving.md). It proves near-minimal raw additive **energy**, not only a large raw difference set. No arbitrary near-Sidon set is claimed to be pseudorandom on cubic measurements.

Let \(f\in\mathbb Z[X]\) be a fixed polynomial of degree at least three, \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), \(S=f(X)\) as a set. Write \(m_h=|\{x:x,x+h\in X\}|\). The same definitions, with \(X'\subset X\) and \(m_h(X')\), are allowed uniformly. Suppose \(S\subset s_0+B\) for a finite set \(B\subset\mathbb Z\) of polynomial height in \(M\), and let \(W=|3B-2B|\), \(b=|B|\). Then
\[
 \boxed{\quad
 E_+(X')=\sum_h m_h(X')^2\ll_{f,\epsilon} |X'|^2+
                              M^\epsilon W(1+M/b) .\quad}          \tag{1}
\]
Constants may depend on a fixed exponent in the polynomial height bound for \(B\). In particular when \(|B+B|\le K|B|\), the right side is \(\ll |X'|^2+M^\epsilon K^{O(1)}(M+|B|)\). This does not require a low-rank model, proper addresses, or a modulus that is cheap in a convex address chart.

## 1. Fixed actual raw gap and two independent score layers

For \(h\ne0\), let
\[
 Q_h=\{f(x+h)-f(x):x,x+h\in X'\}\subset h\mathbb Z\cap(B-B).
\]
The quotient \(\Phi_h(x)=(f(x+h)-f(x))/h\) is an integer polynomial of degree \(\deg(f)-1\ge2\). For every nonzero integer \(u\), solutions of \(\Phi_h(x)-\Phi_h(y)=u\) have a signed divisor \(x-y\ne0\) of \(u\); for each such divisor the corresponding difference polynomial in \(y\) has positive degree and hence only boundedly many roots. The zero difference has at most \((\deg f-1)m_h(X')\) solutions by the fixed degree. The coefficients and all differences in live contributions have polynomial height in \(M\), uniformly in the actual \(h\), so
\[
 |Q_h-Q_h|\gg_{f,\epsilon} M^{-\epsilon}m_h(X')^2 .
\]
For a cubic \(f(X)=aX^3+b_fX^2+c_fX+d_f\) the nonzero factorization is explicitly
\[
 \Phi_h(x)-\Phi_h(y)
        =(x-y)(3a(x+y)+3ah+2b_f).
\]
This is the cubic-specific difference structure in the proof; for a quadratic \(f\), \(\Phi_h\) is linear and the quadratic-sized output at a fixed raw gap is no longer guaranteed.

Use one actual representative of \(B\) from each occupied residue modulo \(|h|\). Translations of \(Q_h-Q_h\) by different representatives are disjoint because \(Q_h-Q_h\subset h\mathbb Z\); they are genuine values of \(3B-2B\). Hence
\[
          W\ge |B\bmod |h||\, |Q_h-Q_h|.
\]
Let \(d_h(B)=|\{(b_1,b_2)\in B^2:b_1\ne b_2,\ h\mid b_1-b_2\}|\). By Cauchy,
\[
 |B\bmod |h||\ge \frac{b^2}{b+d_h(B)}.
\]
Thus for any set \(\mathcal H\subset[1,2M]\) of permitted positive raw gaps,
\[
 \sum_{h\in\mathcal H}m_h(X')^2
 \ll M^\epsilon W\left(\frac{|\mathcal H|}{b}
                        +\frac{\sum_{h\in\mathcal H}d_h(B)}{b^2}\right).  \tag{2}
\]
No adaptive change of \(B\) is made between different \(h\)'s. Each actual nonzero difference of two \(B\) values at polynomial height has only \(M^{o(1)}\) positive divisors, so the second numerator is \(O(M^\epsilon b^2)\). Sum over all \(h\le 2M\) and add the zero gap; this proves (1). The explicit local divisor incidence in (2) can be useful for a specified gap family and need not always be replaced by the total.

## 2. Consequences at critical raw height, and hereditary restrictions

Now take a cubic, \(M\asymp n^2\), and suppose the **actual** score set has
\[
                       |kS|\le n^{2+o(1)}
                 \quad\hbox{for each fixed positive integer }k.          \tag{3}
\]
We can take \(B=2S-c_0\) containing a translate of \(S\), by fixing an actual score \(c_0\in S\). Its size is \(n^{2+o(1)}\). For completeness, depressed cubic scores have subpower binary-sum multiplicity away from their one central sum: the sum of two depressed scores \(x^3+\kappa x+y^3+\kappa y\) is divisible by \(x+y\), and a fixed nonzero sum and selected divisor \(x+y\ne0\) give a quadratic in \(x\); the possible \(x+y=0\) pairs cost \(O(n)\). The standard fixed integral affine change of raw variables and affine change of scores preserve the assertion for the original cubic. Also \(|B+B|=|4S|\le n^{2+o(1)}\), so Plünnecke gives \(W=n^{2+o(1)}\). Thus
\[
                E_+(X')\le n^{2+o(1)}\quad\text{for every }X'\subset X.   \tag{4}
\]
In particular \(E_+(X)\) is at the trivial exponent two. The earlier [hereditary raw-energy cut](https://github.com/Su-long-ai/math/blob/main/notes/original-hereditary-raw-energy-diffusion.md) saves a power below three under an original excess and its hereditary extremal hypothesis. This is a different and stronger exponent on the *extracted low-fold core*, not a replacement of that original hypothesis or a bound for the whole pre-extraction input.

The same conclusion follows directly from (1) if a genuine host \(B\) of size and doubling \(n^{2+o(1)}\) and \(n^{o(1)}\), respectively, is supplied for \(S\). Conversely, any \(X\) with \(M\asymp n^2\) and \(E_+(X)\ge n^{2+\delta}\), after putting \(B=2S-c_0\), forces \(|6S-4S|\ge n^{2+\delta-o(1)}\). The high raw energy part of alternative (3) is ruled out. For \(X=[n]\), the \(n^3\) raw scale agrees with the \(O(n^3)\) bounded range of its fixed cubic folds. For a dense quadratic input \(E_{\rm raw}\asymp n^3\) and fixed folds only \(O(n^2)\) coexist, consistently with the need for degree at least three.

**No deep raw cylinder can carry a large fraction of this true core.** If a true subpalette of size \(m\) is contained in one residue mod \(q\), the support of its actual differences has size at most \(1+4M/q\), so \(m^4\le(1+4M/q)E_+(X)\). Thus at critical height \(q\ge n^\delta\) forces \(m\le n^{1-\min(\delta,2)/4+o(1)}\).

A related bound on **actual score residue collisions** follows from [the exact raw-cylinder theorem](https://github.com/Su-long-ai/math/blob/732b3cc244010fa2ca4a00a06fadd298b943b1d1/notes/original-score-modulus-raw-cylinders.md). For any polynomial-height \(g\), take its common necessary raw pitch \(q_0\mid g\) given by the cubic/critical terms of (1) in that note, but not its optional score-dependent discriminant. Uniformly \(q_0\gg_f g^{1/\nu}\), where \(\nu=2\) for a nonpure depressed cubic, \(\nu=3\) for an affine cube. Write \(n_s=|\{x\in X:f(x)\equiv s\bmod g\}|\) and \(m_r=|\{x\in X:x\equiv r\bmod q_0\}|\). Each \(s\) uses only \(M^{o(1)}\) actual \(r\)'s, by the exact local result and CRT. If \(n_{s,r}\) counts the joint fibers, then
\[
 \begin{split}
 \sum_s n_s^2
 &\ll M^\epsilon\sum_{s,r}n_{s,r}^2
 \le M^\epsilon\sum_r m_r^2\\
 &\le M^\epsilon\left(n+\sum_{\substack{h\ne0\\q_0\mid h}}m_h(X)\right)
 \ll M^\epsilon\left(n+\sqrt{(M/q_0)\,E_+(X)}\right).
                                                                    \tag{5}
 \end{split}
\]
The final Cauchy bound uses the number of nonzero admissible gaps \(\le4M/q_0\) and is valid also when there are none. Consequently on a core satisfying (4), every such \(g\) has
\[
          |f(X)\bmod g|\ \gg\ n^{-o(1)}\min(n,g^{1/(2\nu)}).
\]
In particular one full affine chart whose genuine score image has a common fixed-power gcd cannot carry \(n^{1-o(1)}\) roots from this core in a single score coset. One must still count the actual cosets if only a projected sublattice carries that gcd; the statement does not assert a supply of cheap missing moduli for every chart.

**Boundary.** These arguments reduce the fixed-power intermediate milestone to very sparse raw Sidon-in-energy cores that also have the restrictive score growth in (3). They neither rule out that simultaneous endpoint nor price the middle amplitude \(T_8=n^{5+\delta}\) for arbitrary fixed \(0<\delta<1\).

The [finite regression](../experiments/original-score-fold-forces-raw-sidon-energy.py) checks the two genuinely disjoint value layers, cubic and higher fixed-gap divisor factorization, unequal actual subpalettes and the simultaneous score and raw residue inequalities on composite moduli. These are exact local checks of the interfaces, not finite evidence for the missing global conclusion.
