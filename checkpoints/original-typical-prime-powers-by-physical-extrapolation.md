# Almost every prime power at the prescribed scale, by physical extrapolation

**PROVED.** Let \(N\to\infty\), \(Y\subset[-N^C,N^C]\cap\mathbb Z\) be nonempty,
\[
 |Y|=N^{b+o(1)},\qquad |Y+Y|\le N^{o(1)}|Y|,
 \qquad Q=N^{\beta+o(1)},\qquad C,\beta>0 .
\]
Fix a positive integer \(h\) and put \(a=\min(b,h\beta)\). Then
\[
              \boxed{\quad |Y\bmod p^h|\ \ge\ N^{a-o(1)}
                     \quad\text{for almost all primes }p\in[Q,2Q].\quad}           \tag{1}
\]
That is, for each fixed \(\delta>0\) the set of exceptions to \(|Y\bmod p^h|\ge N^{a-\delta}\) has size \(o(Q/\log Q)\). The same result holds for all but \(o(Q)\) **integers** in any fixed \([cQ,C_1Q]\), \(0<c<C_1\). Finite lists of sets and powers at the same scale work simultaneously by a union bound. The loss can tend to zero sufficiently slowly by diagonalization.

In particular when \(h\beta\ge b\), almost every such prime has
\[
                  |(lY-lY)\cap p^h\mathbb Z|\le N^{o(1)}                  \tag{2}
\]
for every fixed \(l\), by adding one representative of each occupied class to the indicated multiples and using Plünnecke–Ruzsa. No change to formal digit addresses is made in (1) or (2).

The [entropy interpolation theorem](original-entropy-interpolation-cheap-power-moduli.md) supplies **one** good starting modulus, not necessarily prime. Here a different interpolation argument moves a physical reading along *any* long enough constant stencil with a possibly huge step, at no loss depending on the step when it is coprime to the starting modulus. This last point is important: reducing high-degree digit powers modulo a moving polynomial and bounding the coefficients separately would pay for large carries.

## 1. A step-uniform injection

Let \(q\asymp Q\) be an integer, \(w\ne0\) an integer with \(|w|\ll Q\), and set
\[
            g=\gcd(q,w),\quad q'=q/g,\quad w'=w/g .
\]
Assume \(q'\ge N^{\beta/2}\). Fix an integer \(R>2C/\beta+2\). Let \(D\ge1\) be fixed and let \(s_1,\ldots,s_{D+R}\) be distinct nonzero integers of bounded absolute value, subject to
\[
                        d_i=q+w s_i\asymp Q
\]
with all \(d_i>0\). Constants in this section may depend on every fixed bound here. Let \(W\subset Y\) contain one representative of every residue of \(Y\bmod(q')^h\).

For \(\boldsymbol y\in W^D\) form \(U(Z)=\sum_{l=0}^{D-1} y_l Z^l\). The map
\[
                 \boldsymbol y\longmapsto
                   \big(U(s_i)\bmod d_i^h\big)_{1\le i\le D+R}              \tag{3}
\]
is injective for large \(N\).

Indeed let \(V\) be the difference of two such polynomials with the same readings. Then
\[
                      (q'+w's_i)^h\mid V(s_i).
\]
The integers \(m_i=q'+w's_i\asymp q'\) are coprime to \(w'\); two have \(\gcd(m_i,m_j)\mid s_i-s_j\). Consequently
\(\operatorname{lcm}_i m_i\gg (q')^{D+R}\), using the product divided by the product of pairwise gcds as a lower bound. Every \(m_i\) divides the **same** integer
\[
                         (w')^{D-1} V(-q'/w').
\]
This follows by reducing \(-q'/w'\) to \(s_i\) modulo \(m_i\). The integer has absolute value \(O_D(N^C (q')^{D-1})\), with dependence also on the fixed comparison constants. Thus it vanishes. The primitive polynomial \(q'+w'Z\) divides \(V\) over \(\mathbb Z\) by Gauss's lemma. If \(V=(q'+w'Z)V_1\), the coefficients of \(V_1\) are \(O_D(N^C/q')\): use \(b_j=(a_j-w'b_{j-1})/q'\) from the constant term up with \(b_{-1}=0\), where the \(a_j,b_j\) are the coefficients of \(V,V_1\) and \(|w'/q'|\) is bounded. The new congruences are \(m_i^{h-1}\mid V_1(s_i)\). Repeat, stopping if the polynomial is zero. We obtain
\[
                           (q'+w'Z)^h\mid V(Z)\quad\text{over }\mathbb Z.
\]
If \(V\ne0\), its **lowest nonzero** coefficient is therefore a multiple of \((q')^h\). As this is the difference of two members of \(W\), this is impossible. This proves (3) without assuming any carry is zero or any original residue class is a singleton.

For a given \(i\), \(U(s_i)\) belongs to \(L_+Y-L_-Y\) with \(L_+,L_-\) bounded in terms of the fixed stencil and \(D\). For any positive modulus \(m\),
\[
     |(L_+Y-L_-Y)\bmod m|\le
       |Y\bmod m|\frac{|(L_++1)Y-L_-Y|}{|Y|}
           \le N^{o(1)} |Y\bmod m|.                                      \tag{4}
\]
Indeed add a largest fibre in \(Y\bmod m\) to representatives of the left-hand residues. Repetitions and signs in the integer coefficients cause no problem. Combining (3) and (4) gives
\[
    \boxed{\quad D\log_N |Y\bmod(q')^h|
                 \le \sum_{i=1}^{D+R}\log_N |Y\bmod d_i^h|+o(1).\quad}       \tag{5}
\]
In particular this remains true uniformly over *moving* indices in any fixed finite set. It was crucial to encode the original integers \(y_l\) and to extrapolate to the rational root \(-q'/w'\), rather than truncate an expanded coefficient vector separately at every evaluation.

## 2. Density one among the integers

Fix \(0<\delta<a\); \(a=0\) and larger losses are trivial. Call \(d\asymp Q\) bad if \(\log_N|Y\bmod d^h|<a-\delta\). By entropy interpolation there is \(q_0=N^{\beta+o(1)}\) with \(|Y\bmod q_0^h|\ge N^{a-o(1)}\). If necessary to ensure \(q_0\le Q\), apply the theorem at a sequence of exponents increasing sufficiently slowly to \(\beta\) from below. Thus we can multiply by a positive integer to take \(Q\le q\le2Q\), retaining this image lower bound at \(q\). Choose \(0<\eta<\min(\delta/(4h),\beta/4)\). If \(\gcd(q,w)\le N^\eta\), then
\[
                \log_N |Y\bmod(q')^h|\ge a-h\eta-o(1)\ge a-\delta/3 .
\]
Choose \(D\) so large that \(D(a-\delta/3)>(D+R)(a-\delta)\) and \(D+R\ge3\). By (5), for **every fixed** \(S\), at most \(D+R-1\) nonzero \(s\) with \(|s|\le S\) give a bad \(q+ws\in[cQ,C_1Q]\). Importantly the bound is independent of \(S\); the threshold on \(N\) may depend on it.

There are \(O(Q)\) possible \(w\). Those with \(\gcd(q,w)>N^\eta\) have count \(O(Q N^{-\eta+o(1)})\) by summing over divisors of \(q\) in this range, so are negligible even with \(S\) choices each. For \(\omega_S(m)\) the number of prime divisors \(\le S\) of a nonzero integer \(m\), double count \(d=q+ws\) for prime \(s\le S\) to obtain
\[
         \sum_{d\ {\rm bad},\ cQ\le d\le C_1Q}\omega_S(d-q)
                     \ll_{c,C_1} (D+R)Q+o_S(Q).                         \tag{6}
\]
Here \(q\) itself is not bad. For uniform \(d\) in this interval (omitting \(q\)), \(\omega_S(d-q)\) has mean \(A_S+o_S(1)\) and variance at most \(A_S+o_S(1)\), where \(A_S=\sum_{p\le S}1/p\). This follows by counting residues modulo single primes and distinct prime pairs, uniformly in the shift \(q\). Hence the fraction with \(\omega_S(d-q)<A_S/2\) is \(O(1/A_S)+o_S(1)\). Apply (6) on the complement, first let \(N\to\infty\) and then \(S\to\infty\), and use \(A_S\to\infty\). This proves the integer assertion.

## 3. Transferring to primes without any fixed-centre prime tuple conjecture

We use two standard results in precisely the following forms.

* [Green–Tao, *Linear equations in primes*, §§5–6, Definitions 6.1–6.2 and Proposition 6.4](https://arxiv.org/pdf/math/0606088#page=24). For any fixed complexity bound \(B\), put \(W_*=\prod_{p\le w_*}p\) with \(w_*\to\infty\) arbitrarily slowly (see the convention in §5). At scale \(L\), on a prime cyclic group of size \(P\in[C_* L,2C_* L]\) with \(C_*\) a sufficiently large fixed constant, there is a nonnegative majorant \(\nu\) for a fixed positive constant times
\(\frac{\varphi(W_*)}{W_*}\log(W_*x+b_*){\bf1}_{W_*x+b_*\ {\rm prime}}\)
on \(L^{3/5}\le x\le L\), for any reduced class \(b_*\bmod W_*\). The average of a product of \(\nu\) on any fixed system of nonconstant affine forms of finite complexity with number, variables and coefficients bounded by \(B\) is \(1+o(1)\). We invoke the **majorant**, not any conjectural prime asymptotic in that paper.
* [Conlon–Fox–Zhao, *The Green–Tao theorem: an exposition*, Definition 4.2 and Theorem 4.3](https://arxiv.org/pdf/1403.2957#page=8). For fixed \(k\ge3\) on such prime cyclic groups, if \(\nu\) satisfies the \(k\)-linear forms condition and \(0\le F\le\nu\), \(\mathbb E F\gg1\), then \(\mathbb E_{x,d}\prod_{j=1}^{k} F(x+jd)\gg1\). The translate from indices \(0,\ldots,k-1\) is immaterial. The forms required in their condition are a fixed bounded system with pairwise nonproportional linear parts (the missing index and the choices of copies distinguish the supports). Thus the preceding majorant suffices by choosing \(B\) large enough.

Suppose for contradiction that \(\gg Q/\log Q\) primes \(p\in[Q,2Q]\) are bad along a subsequence. Use \(D,R\) from §2, \(k=D+R\), and let \(\mathcal E\) be the integers \(q\in[Q/2,3Q]\) with
\(\log_N|Y\bmod q^h|<a-\delta/3\). We have \(|\mathcal E|=o(Q)\) by §2, applied with the smaller tolerance. Choose \(w_*\) tending to infinity so slowly that \(W_*|\mathcal E|=o(Q)\), \(W_*=Q^{o(1)}\), within the range for the majorant. This is possible with \(L=\lceil3Q/W_*\rceil\) since \(\log L\sim\log Q\); one may take constant values on sufficiently long successive ranges.

By pigeonholing there is a reduced \(b_*\bmod W_*\) with \(\gg Q/(\varphi(W_*)\log Q)\) bad primes in that class; all these primes exceed the small factors of \(W_*\). On the above cyclic group define \(F(x)\) to be a sufficiently small fixed constant times the displayed weighted prime function restricted to these bad primes in the dyad, and zero elsewhere. Its support in integer representatives lies in \([L^{3/5},L]\) for large \(N\). Thus \(0\le F\le\nu\) and its mean is bounded below by a positive constant. Put
\[
                      G(x)=\mathbb E_d\prod_{i=1}^k F(x+id).
\]
The two quoted results give
\[
   \mathbb E_x G(x)\gg1,\qquad
   \mathbb E_x G(x)^2
     \le \mathbb E_{x,d,e}\prod_{i=1}^k \nu(x+id)\nu(x+ie)=1+o(1).        \tag{7}
\]
Indeed the \(2k\) forms in the second estimate have linear parts \((1,i,0),(1,0,i)\) for \(1\le i\le k\), pairwise nonproportional. In particular no fixed-centre or twin-prime estimate is used.

Take \(C_*>10\) also. Any contributing cyclic progression with \(d\ne0\) lifts to a genuine, possibly decreasing arithmetic progression: differences of successive supported representatives have magnitude at most \(L\), so all are the same integer \(d_0\) since \(2L<P\). The **preceding** integer \(x_0\), congruent to \(x\bmod P\), yields in the original prime coordinates
\[
                  p_i=q+i w,\qquad
           q=W_*x_0+b_*,\quad w=W_*d_0 .
\]
Because \(k\ge3\), \(|w|\le Q/(k-1)\) and \(q\in[Q/2,3Q]\). The number of cyclic \(x\)'s arising from \(q\in\mathcal E\) is at most \(|\mathcal E|=o(P)\), by the slow choice of \(W_*\). Their contribution to the first average in (7) is \(o(1)\) by Cauchy and the second average. The case \(d=0\) also costs \(o(1)\), since \(F\ll\log Q\) and \(P=Q^{1+o(1)}\).

Some nontrivial progression of bad primes therefore has a preceding \(q\notin\mathcal E\). Moreover \(\gcd(q,w)=1\) since it divides distinct primes. Use (5) with \(s_i=i\). The left side is at least \(D(a-\delta/3)\) and the right side at most \((D+R)(a-\delta)+o(1)\), a contradiction. This proves (1).

## 4. Consequences and limitations for the original stock

For actual \(X\) of size \(n^{1-o(1)}\), height \(n^{O(1)}\) and \(S=f(X)\) with \(|kS|\le n^{2+o(1)}\) for every fixed \(k\), the set \(Y=2S\) has size \(n^{2+o(1)}\) by the [fourth moment bound](original-cubic-image-fourth-and-global-eighth-saving.md). Thus at **almost every original prime** \(p\asymp n\), \(|2S\bmod p^2|\ge n^{2-o(1)}\) and \(|(lY-lY)\cap p^2\mathbb Z|\le n^{o(1)}\). At almost every prime \(p\asymp n^{2/3}\), these conclusions hold with \(p^3\). In particular [the equal-first-two-moments restriction](original-all-sublog-rank-and-fixed-near-unit-width.md#3-a-separate-consequence-on-arbitrary-low-folds-and-the-gap) now holds **simultaneously for all occupied raw classes** for almost all of the latter primes, with a common subpower difference inventory per prime. None of these statements requires choosing a prime separately after each target.

This also gives a true conditional entropy statement. For uniform \(U\in Y\), a largest fibre modulo \(p^h\), added to representatives, has size at most \(|2Y|/|Y\bmod p^h|\). Thus the entropy in base \(N\) of \(U\bmod p^h\) is \(a+o(1)\) for almost all \(p\), simultaneously for fixed powers. Subtracting consecutive entropies gives the corresponding low-to-high digit increments. This is not pointwise equidistribution, perfect lifting, or a theorem on arbitrary weights with no control of their concentration.

The [finite regression](../experiments/original_typical_prime_powers.py) checks the step-uniform injection with nontrivial gcd, reversed steps and carry, degeneration without the excess stencil length, isolated bad moduli, and genuine pure/nonpure fifth-scale inputs. The density transfer is an asymptotic proof, not a numerical inference. The unrestricted fifth-power eighth moment remains **open**: its arbitrary inputs need not be low-doubling at the stated level, and even at near-sixth scale a projection statement does not produce early secant parameters.
