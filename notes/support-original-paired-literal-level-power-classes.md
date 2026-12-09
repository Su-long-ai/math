# Private odd (and fixed-prime nondivisible) support on literal four-slot subtotals

This is an exact four-root receiver and a positive consequence on the same original unmarked excess as [the six literal full-radical packets](https://github.com/Su-long-ai/math/blob/1f65af0e1e734da8edd598ba809c379db846f001/notes/support-original-fresh-exact-level-radical-two-shores.md). Here support means **valuation nonzero modulo a fixed prime**, not merely divisor support. The vocabulary in this stronger valuation version is **source-only**, chosen arbitrarily from the true four source roots. The earlier full-radical result with independently adaptive vocabularies on both complete shores remains distinct.

Use the same actual exact total $s$ and four physical roots $X$, with six distinct signed source pair scores $A_1,\dots,A_6$ after paying the original repeated-score gates. One true target chord has exact score $B$, the other $s-B$. Set $C_i=B-A_i$; reversing the global sign of each old literal subtotal only changes a constant sign. Retain every $C_i\ne0$ and all true binary score gates. Let $V_X$ be any nonzero polynomial-height integer determined from the four roots $X$. Put into it all nonzero $A_i-A_j$ and the fixed leading coefficient of the cubic. For fixed prime $\ell$ define
\[
       R_i^{(\ell)}
       =\prod_{\substack{q\mid C_i,\ q\nmid V_X\\ v_q(C_i)\not\equiv0\;(\bmod\ell)}}q .
\]
The six packets are genuinely pairwise coprime, since a common prime would divide the known source difference. For $\ell=2$ these are truly odd valuations, with no claim of valuation one.

## 1. Four visible roots and one actual power class recover the target for any two live exponents

Fix a vector $e\in(\mathbb Z/\ell)^6$ with at least two nonzero coordinates and choose a nonnegative integer representative of each coefficient. Given the exact rational $\ell$-th power class of $\prod_i C_i^{e_i}$, there are only $L$ physical target rows. Use a signed $\ell$-power-free representative $d$ of polynomial height; impossible representatives can be ignored. Outside the early vocabulary, the $C_i$ are pairwise coprime in prime support. Thus if $e_i\ne0$, for every prime $q\nmid V_X$ the exponent of $q$ in the $\ell$-power-free kernel of $C_i$ has uniquely specified residue $e_i^{-1}v_q(d)$ whenever $q\mid C_i$ and zero whenever $q\nmid d$. For a prime dividing $d$ one need not know whether it is assigned to index $i$: there are only $\ell^{O(\omega(dV_X))}=L$ possible coefficient kernels for each selected coordinate, allowing the unassigned choice and arbitrary early local exponents. This is a genuine menu even though no individual factorization need have been supplied. Signs cost at most a fixed factor.

Choose two nonzero coordinates $i,j$. On the divisor-sized menus write
\[
 C_i=a u^\ell,\qquad C_j=b v^\ell,\qquad
 a u^\ell-b v^\ell=A_j-A_i\ne0 ,
\]
with nonzero integer coefficients and integer variables of polynomial height. A fixed such equation has $L$ solutions uniformly for fixed $\ell$. A direct proof is enough: factor the homogeneous binomial over $\mathbb Q$ into primitive integral irreducibles and scalar. It is squarefree over $\overline{\mathbb Q}$ as a homogeneous binary form with two nonzero leading coefficients. Any nonzero factor value divides the fixed nonzero right side, so it is from a divisor-sized menu. If there is an irreducible degree-$r\ge2$ factor, after fixing its nonzero value use the norm of the bounded-height linear algebraic integer $a_0u-a_0\alpha v$ in its degree-$r$ root field; a fixed norm gives $L$ ideals, and a bounded-height unit box has polylogarithmically many points in fixed field degree (uniform separation by Northcott). If it splits entirely into linear factors, fix the values of any two independent forms. This division and norm proof also covers $\ell=2$. In that case for $e_i=e_j=1$ there is the more explicit identity
\[
         (2B-A_i-A_j)^2-d(2w)^2=(A_i-A_j)^2 .
\]
Having recovered $B$, the two true target binary scores are $B,s-B$; both have the usual divisor-sized ordered fibres. No other target head or prime name was read.

## 2. Conditional entropy of the real odd support from unmarked excess

If the product of the outside packets over the nonzero coordinates of $e$ is $\le J$, then the class in §1 has a menu of at most $LJ$ values **before reading the target**. Enumerate its outside support integer up to $J$ and then the finitely many exponent choices per prime; the inside support is in the source-known vocabulary. Each choice has $L$ rows by §1. Sum over the actual $n^4$ sources:
\[
  \#\{\text{original octets with }\prod_{i:e_i\ne0} R_i^{(\ell)}\le J\}
   \ll L J n^4 .
\]
Hence on original excess $T\ge n^{5+\delta}$, with $J=n^{1+\delta-\eta}$ and fixed $\eta>0$, every pair of these actual packets has product $>J$ on all but a power-small fraction of that same exact stock. A union over all 15 pairs is constant loss, and can be used simultaneously for any prelisted finite collection of fixed primes $\ell$ and genuine source cuts. This asserts rank at least five for the six true classes modulo source-supported factors, not arbitrary global linear independence among unnamed fields.

For $\ell=2$, at most one of the six actual packets can be $\le\sqrt J$, and any four have product $>J^2$. The latter is over raw height at $M\ll n^2$ for $\eta<\delta$. Given those four actual odd packet names plus the four true source roots and one true head of the target binary chord, the same physical CRT reads its remaining root with at most $3^{\omega(\prod R_i^{(2)})}=L$ candidate lifts, then the actual complementary score reads the last two roots. For polynomially bounded score heights the explicit conductor determines whether the fifth head is needed. This lemma does not make any packet names early or replace the six full-radical absolute score-height decoder at small $\delta$.

This price includes actual coefficients and output classes, not only a Legendre evaluation at an unrelated prime. It does not assert that a single chosen $C_i$ cannot be an $\ell$-th power, or that a separate target-dependent class vocabulary can be folded into the source menu. Nor does it assert each surviving odd prime has valuation exactly one.


## 3. One natural *late* odd-support integer, without score-height decoding

The six packets may be aggregated to the natural squarefree integer
\[
                   P_X^{(\ell)}(B)=\prod_{i=1}^6 R_i^{(\ell)} .
\]
Its prime assignments between the genuine six factors need not be specified. Given this single integer and the true four source roots, enumerate the index and nonzero exponent residue of each prime. At most $(6\ell)^{\omega(P)}=L$ assignments, together with the divisor-sized early power-class choices, give the two input classes for the exact binary norm in §1. Thus this single unnamed-orientation support product, once named, gives $L$ actual target rows with only four visible roots. It does not require the product to exceed score or raw height, unlike the CRT decoder. On the original excess simultaneously satisfying the 15 pair conditions, it nevertheless exceeds $J^3$ by multiplying three disjoint pair inequalities. This is an explicitly defined support statistic of the six true subtotals, not an arbitrary additional integer payload. Its *name still depends on the unseen target* and is not made early by the support theorem.
