# Stable smaller-alphabet cuts for the true raw-diagonal old-lag measure

**Unrestricted scalar eighth moment OPEN.** These are exact high-branch reductions for the \({\cal D}_{Q;m}\) in the [rootwise CRT signed estimate](support-literal-alternate-rootwise-crt-splice.md). The alphabet is an actual subset of the true integer roots, not a new list of score or prime labels. There is a genuine remaining branch with three/four local colours; the abstract model in §4 explains why normalized hereditary bounds alone do not pay it.

Fix \(M\le n^{C_0}\), and let \(K\) be the positive weighted supremum of the same scalar collision form on the original finite alphabet, normalized by \(\sum_x w_x^q=1\), where \(1<q<2\) and \(s=8/q=5+\kappa_*\) with \(0<\kappa_*<1\). An indicator power excess is included by choosing \(\kappa_*\) smaller than its exponent. Take an optimizer \(w\ge0\), put \(\mu_x=w_x^q\), and assume \(K\ge n^{\delta_0}\) for some fixed \(\delta_0>0\). The statements use only this actual supremum and nonnegative weights, or any comparable extremizer supplies explicitly stated.

## 1. The original extra-lag diagonal and one actual alphabet extraction

With the same crossed raw \(E,F\), use only \(C(E)=C(F)\) **exact**, \(E_i\equiv F_i\bmod Q\) in all corresponding slots, and the preselected genuine original lag filter \(m\mid G(E)-G(F)\). Thus in the original two \(t\)-quartet order, if
\[
 R_{r,s}(t)=
 \sum_{\substack{x,u\equiv r,\ y,v\equiv s\bmod Q\\
    f(x)-f(y)-f(u)+f(v)=t}} w_x w_u w_y w_v,
\]
one has \({\cal D}_{Q;m}=\sum_{t:m\mid t}(\sum_{r,s}R_{r,s}(t))^2\). The two colours here are internal to **one** true \(t\)-quartet; the other quartet may use different colours. The old \(Q\mid t\) is automatic for every choice \(r,s\). In particular a fixed deeper \(m\mid t\) does not by itself cut the number of possible coarse colour vectors. No flat counting of all lag names is used below.

For every specified ordered four-colour vector \({\bf r}=(r_1,\ldots,r_4)\) of the crossed row, let \(W({\bf r})\) be any nonnegative submass satisfying the true conditions just stated. Let \(w^{[r]}\) be \(w\) restricted to the **actual** root alphabet in residue class \(r\). Dropping the positive \(m\)-filter or additional record masks, then using ordinary exact integer orthogonality and Hölder, gives
\[
 W({\bf r})\ \le\ \int_0^1\prod_{i=1}^4 |F_{w^{[r_i]}}(\alpha)|^2\,d\alpha
             \ \le\ \prod_{i=1}^4 T(w^{[r_i]})^{1/4}.       \tag{1}
\]
Here \(F_v(\alpha)=\sum_xv_x e(\alpha f(x))\) and \(T(v)=\int|F_v|^8\). Therefore, if a menu \({\cal P}\) has mass
\[
            \sum_{{\bf r}\in{\cal P}} W({\bf r})\
                >K\sum_{{\bf r}\in{\cal P}}\prod_i \mu(A_{r_i})^{s/4},       \tag{2}
\]
then **one individual genuine residue alphabet** \(A_{r_i}\) already has \(T(w^{[r_i]})/\|w^{[r_i]}\|_q^8>K\). No union of four buckets is needed. The exact version of this argument works on any previously chosen true rootwise subalphabet, with its unrenormalized weights; (2) compares against the original \(K\), not against a newly divided \(T\). For purely unweighted induction the analogous condition is the same mass bound with \(\prod_i |A_{r_i}|^{5/4}\) and the corresponding fifth-power bound.

## 2. Stable common CRT alphabet cap on the original root-product weights

At a nonzero optimizer weight, the Euler equation gives the true fixed-slot weighted marginal \(\mu_x\): all eight slot marginals are equal by within-sign permutations and exchanging the two sides. In particular
\[
 K w_x^{q-1}
   \le\int_0^1|F_w(\alpha)|^7\,d\alpha
   \le K^{5/6}\left(\int|F_w|^2\right)^{1/6}.
\]
The latter moment is \(\le3\|w\|_2^2\le3\) (drop the factor three on a score-injective tail), so \(\max_x\mu_x\ll K^{-q/[6(q-1)]}\). This elementary polynomial atom bound will only pay removal of actual sampled roots. It is not a mixed-row conditional atom claim.

Take \(k=\lfloor(\log n)^{1/3}\rfloor\), \(P=n^{b/k}\) for a small fixed \(b>0\) compared with \(\delta_0 q/[6(q-1)]\), and \(B=(\log n)^{12}\). There is a common squarefree product \(Q=\prod_{i=1}^k p_i=n^{b+o(1)}\) with \(p_i\in[P,2P]\), and a **rootwise** restriction \(A'\subseteq A\), preserving \(T(w1_{A'})\ge(1-o(1))K\), such that for every final CRT class \(r\)
\[
       \mu(A'_r)\le B^k/Q,\qquad |A'_r|\le nB^k/Q .           \tag{3}
\]
A fixed finite prime exclusion, or a fixed positive-density residue class of primes, does not affect the argument. This \(Q\) is chosen before making the actual old-lag co-bin, not transferred onto an arbitrary already marked list.

For completeness, at each real surviving CRT parent node sample \(O(P\log P/B)\) actual roots twice: once in its normalized original mass \(\mu\) and once in normalized counting measure. In either measure every prime's child cell of relative mass \(>B/p\) is hit, by the finite union bound over \(O(P^2)\) actual candidate cells. For a nonsampled true root, belonging to either heavy cell at a prime requires that prime to divide one of its nonzero differences from the bounded sample list. Its fraction of bad bank primes is \(O(\log P\log M/B)\). The sampled roots themselves cost mass at most \(O(P\log P/B)(2P)^k\max_x\mu_x=n^{-c+o(1)}\) at each stage for suitable \(b\). Thus a single common prime deletes \(o(1/k)\) of the original \(\mu\) while achieving both required child caps on every parent (delete all the heavy cells for that chosen prime). Exclude previously used primes; their number is negligible. Multiplying the cap yields (3). The true optimizer marginal bounds the total lost scalar mass by \(8K\,\mu(A\setminus A')=o(K)\); no stationarity after deleting roots is assumed. Because \(B^k/Q=o(1)\), alphabet extraction via one class is a genuinely strict cardinality shrink, not renaming a fixed-size selection.

## 3. Actual local colour defects that really are paid

For a true crossed record in \({\cal D}_{Q;m}(w1_{A'})\), let \(r_p\) be the number of distinct raw classes among its four physical \(E\)-roots at \(p\mid Q\). The corresponding \(F\)-roots are matched to these same actual classes. For a fixed per-prime equality partition, the number of ordered CRT vectors is at most \(\prod_{p\mid Q}p^{r_p}\); there are at most \(15^k\) partitions. Equations (1) and (3) therefore show that marked mass on any given range of these patterns is bounded, at its worst allowed defect product \(J_*=\min\prod_{p\mid Q}p^{4-r_p}\), by
\[
                    K\,15^k B^{ks}\, Q^{-1-\kappa_*}/J_* .             \tag{4}
\]
The divisor \(m\) is the original actual lag factor and is dropped only in the positive pointwise bound (1); no second marking or alphabet naming cost is added. Any violation of the more precise weighted threshold (2) forces a strict improvement on one actual smaller alphabet. For example if \(\prod_p p^{4-r_p}\ge Q^{2-\kappa_*/2}\), then (4) is \(KQ^{-3-\kappa_*/2+o(1)}\), below the natural \(Q^{-3}\) raw diagonal scale. At one prime, the same bound gives \(O(KB^s p^{r-5-\kappa_*})\) for \(r\) true colours; it genuinely pays \(r\le2\). Relative slack is explicit and not confused with the full unmarked \(T\).

For orientation, \(4-r_p\) equals the rank of the equality graph on four **actual** \(E\)-roots at \(p\). If the record has eight distinct integer roots, each equality edge means a divisor of a nonzero true raw difference. There is no right to swap that difference to a newly suggested crossing. For instance if the repeated class is \(x\equiv y\bmod p\), the actual raw pairing already makes \(x,y,u,v\) share that class. Then for any imposed \(p^2\mid t\) with \(f'(x)\) a unit, Taylor yields the *actual* ordinary \(p^2\mid (x-y)-(u-v)\), not just its congruence modulo \(p\). This is an additional structural fact, not a global count at small primes. Three/four local colours remain possible on a thick branch.

## 4. Exact sharp hereditary obstruction, not an arithmetic example

Heredity and balanced buckets alone cannot replace the \(Q^{-1-\kappa_*}\) bound for fully distinct colours by \(Q^{-3}\). Consider an abstract positive eight-linear record tensor on \(Q\) equal disjoint classes of \(N\ge2\) vertices each, using four distinct colours with two **distinct** vertices per colour, of constant mass \(\alpha=K/N^{8(1-1/q)}\) per ordered record. For any actual subalphabet weights \(v\),
\[
 D(v)=\alpha\sum_{\substack{r_1,\ldots,r_4\\{\rm distinct}}}
         \prod_{i=1}^4\sum_{\substack{x,y\in r_i\\x\ne y}}v_xv_y
 \le\alpha\,N^{8(1-1/q)}\left(\sum_r\|v|_r\|_q^2\right)^4
 \le K\|v\|_q^8.
\]
It meets exactly the same hereditary normalized bound for **all** weighted and unweighted smaller alphabets. Yet uniform normalized weights give \(D(v)=(1+O(Q^{-1}+N^{-1}))K Q^{-1-\kappa_*}\). This is an abstract subset/weight obstruction only, not a construction of cubic collisions or of an arithmetic excess. It identifies what further input must exploit: the true arithmetic relationships of the four old raw colours, not only the number of color labels or decoder multiplicity.

The [finite regression](../experiments/check_support_raw_diagonal_colour_alphabet.js) checks all exact source and target score conditions in 24,000 distinct-root true t-octets with \(Q=35,m=175\), 653 local-CRT alphabet menus, 5,952 same-colour derivative tests, and the abstract tensor normalization. The unrestricted \(r=3,4\) high-diagonal alternatives remain open.
