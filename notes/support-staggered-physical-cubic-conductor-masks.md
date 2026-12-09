# Staggered actual p-adic conductor masks and their alignment obstruction

**Unrestricted scalar cubic eighth moment OPEN.** The [middle-digit proof](support-physical-prime-power-middle-digit-cubic-receiver.md) can also retain irregular nested conductor spacings without recording independent random digits. Here is a different receiver: if the true first score constraint and a true derivative constraint freeze sufficiently many *different* exponent positions, no generic good-line hypothesis is needed. The alternative gives a concrete alignment obstruction on the actual supplied phase carrier.

## Physical score tests and frozen intervals

Let \(p\) be prime and suppose actual \(Q(x)\), for an integer cubic \(Q\), satisfies specified tests
\[
           \left\|\lambda_i Q(x)/p^{r_i}-c_i\right\|\le p^{-b_i}
                                                         \tag{1}
\]
with \(p\)-unit \(\lambda_i\), real centers, and positive integers \(r_i,b_i\). Define a **frozen block ending at \(t\)**, of length \(e\), if one test satisfies
\(r_i-b_i+e\le t\le r_i\). This is a property of an individually supplied interval, not of a union of partial intervals from different tests. Indeed multiplying the phase test by \(p^{r_i-t}\) gives
\(\|\lambda_i Q(x)/p^t-p^{r_i-t}c_i\|\le p^{-e}\). Given the true lower prefix of the raw root, at a full higher \(p^e\) digit the unit derivative pins that raw digit to \(O(1)\) actual residue choices. This argument tolerates any actual unit twist at each frozen block.

Let \(j=eJ\), \(1\ll e\log p=o(j\log p)\), and \(0<\ell\ll j\), and consider \(0\le x<p^{j+\ell}\), writing \(x=a+p^j y\), \(0\le a<p^j\). Suppose
\[
             Q'(a)=c_0+p^w R_1(a),\qquad
                 Q'(a),\ R'_1(a)\in\mathbf Z_p^\times
\]
on the physical rows being counted. The equality is polynomial, \(c_0\) is fixed, and \(w\ge0\) fixed for this stock. Use \(P(z)=z^3+\kappa z\) for the direct nonsingular case or the actual valuation normalizations in the earlier digital receiver; the present test below has to be checked for that normalized inventory, not assumed.

Define the **low mask**
\[
 S_0=\{i\in[1,J]:ei\text{ is a frozen block endpoint in (1)}\}.
\]
For each possible exact gap exponent \(u\in[0,\ell-1]\), define the **shifted derivative mask**
\[
 S_u^\partial=\{i\in[1,J]: j+u+w+ei\le 2j,\ 
                  j+u+w+ei\text{ is a frozen block endpoint in (1)}\}.
\]
These masks depend only on the supplied conductor tests and \(w\); no arbitrary phase notion of a new independent digit is imposed.

## An explicit staggered-case count

Fix small constants \(\delta,\gamma>0\) and take \(\ell\asymp\rho j\) with \(0<\rho<\delta/4\). Suppose \(|S_0|\ge(1/2-\epsilon)J\), with \(\epsilon<\gamma\rho/4\), and let
\[
 {\cal B}=\{0\le u<\ell:\ |S_0\cup S_u^\partial|<(1/2+\delta)J\}.
\]
If \(|{\cal B}|\le(1/2-\gamma)\ell\), the number of actual \(x\) obeying (1) and the unit conditions is at most
\[
                  p^{(j+\ell)/2-cj+o(j)}
\]
for some fixed \(c>0\). The \(o(j)\) loss is in base-\(p\) exponents and uses \(e=o(j)\), \(e\log p\to\infty\).

To see this, if \(y,y'\) are both true partners of the same \(a\), put \(h=y-y'=p^u b\) with \(b\) an actual \(p\)-unit. Subtract the appropriate two projected tests at \(j+u+w+ei\). Taylor is exact modulo \(p^{2j}\); it gives the condition for \(hQ'(a)\) modulo \(p^{u+w+ei}\). Subtract the known \(p^u b c_0\) and divide by \(p^{u+w}\). The result is the required \(O(1/B)\)-width test of the **actual** \(bR_1(a)\) mod \(B^i\), \(B=p^e\), at each \(i\in S_u^\partial\). There is no loss from a partial block, since projected endpoints can be chosen at \(j+u+w+ei\) exactly. The multiplier is a unit even after including \(b\).

If a bin of \(y\)'s has a difference \(h\) with \(u\notin{\cal B}\), fix this one actual \(h\). At every position in the union of the two masks, one unit derivative test suffices to leave \(O(1)\) choices of the next raw \(a\)-digit, by exact Taylor after its lower prefix. An omitted position has \(B\) possibilities; the first raw digit may cost \(B\) unconditionally. Thus there are at most \(p^{(1/2-\delta)j+o(j)}\) real \(a\)'s for this fixed \(h\). Sum over at most \(2p^\ell\) true \(h\)'s and at most \(p^\ell\) \(y\)'s per \(a\), still a fixed power below \(p^{(j+\ell)/2}\) since \(3\ell/2<\delta j\).

In a bin without such a difference, the actual \(p\)-ary radix tree of \(y\) cannot branch at level \(u\notin{\cal B}\): any two distinct children supply a difference of valuation exactly \(u\). Hence it has at most \(p^{|{\cal B}|}\) leaves. The first mask alone permits at most \(p^{(1/2+\epsilon)j+o(j)}\) low parts \(a\), by the same Taylor bound. Multiplying gives a power saving by \(\epsilon j<\gamma\ell\). This proves the count with no generic independence assumption for the derivative bits.

## What a surviving dense irregular model must do

Suppose also that every shifted mask being considered has size at least \((1/2-\epsilon)J\). Then for every \(u\in{\cal B}\) the two masks differ in at most \(2(\delta+\epsilon)J\) positions. If \(|{\cal B}|\ge(1/2-\gamma)\ell\) and \(\ell/e\to\infty\), one residue class modulo \(e\) has at least that same proportion of its possible shifts in \({\cal B}\), up to endpoint rounding. For \(\gamma<1/10\) two such shifts differ by \(ke\), \(1\le k\le3\), by the pigeonhole principle. Their shifted masks are exact translates by \(k\) away from \(O(k)\) terminal positions: the definition uses the same frozen interval list and the same absolute upper Taylor cutoff \(2j\). Consequently
\[
                  |S_0\mathbin{\triangle}(S_0-k)|
                      \le 4(\delta+\epsilon)J+O(1).
\]
A genuinely staggered conductor sequence can thus be rejected by the direct count. Hard sequences of this type must have a densely recurring approximate short period in their frozen masks (or high-mask deficiency), not merely ordinary low additive doubling. This short-period condition alone is not a paid classification; the independently twisted regular-deck result is one concrete complementary class.

For application to a supplied **proper physical phase box** of rank \(o(\log n)\) with nested directions \(\lambda_i/p^{r_i}\), pad its original coefficient axes and average over its one real offset as in the earlier receiver. A near-top high fraction gives \(n^{2-o(1)}\) actual score differences meeting (1) with \(b_i\) the logarithm of the axis length minus the logarithmic pad loss. On one actual anchor, the resulting arithmetic count excludes such a staggered model when \(M\asymp n^2\), \(p^{j+\ell}=M^{1+o(1)}\) covers the actual height, and the above mask and true unit conditions hold with a fixed margin on the relevant physical roots. It does not force these masks from an unrestricted high-amplitude set.

[Exact regression](../experiments/staggered_physical_cubic_conductor_masks.py) checks the projected phase identity at uneven depths, normalized Taylor differences, and the radix-tree implication on physical small integer roots.
