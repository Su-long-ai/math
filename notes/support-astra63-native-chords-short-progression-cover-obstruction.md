# A short-progression cover is incompatible with the true dense native raw chords

**A conditional obstruction in the critical low-fold model. The unrestricted cubic eighth moment remains open.** The receiver below does not claim that small doubling alone supplies this cover. It uses the actual partition of input roots into one native residue class at a time, rather than replacing the true rooted chords by independently chosen h and z.

Let \(f(x)=a x^3+b x^2+c x+d_0\) be fixed integral, \(a\ne0\), and \(X\subset[-M,M]\), \(|X|=n,\ M=n^{O(1)}\). Remove the fixed bounded region needed for injectivity of \(f\) on the remaining roots. For a native prime \(p\) write \(N=n^2/p,\ m=n/p\), and for actual ordered pairs \(x\ne y,\ x\equiv y\bmod p\) put
\[
 h=(x-y)/p,\qquad z=(f(x)-f(y))/p,\qquad
 Z=\{(f(x)-f(y))/p:x,y\in X,\;x\equiv y\bmod p\}.
\]
Include \(0\) in \(Z\) by the diagonal as above. Define the native raw collision budget
\[
 \mathcal E_p=\sum_{h\ne0}\#\{(x,y)\in X^2:x-y=ph\}^2 .
\]
If \(E_{\rm raw}(X)\le n^{2+o(1)}\), then for almost every prime \(p\asymp n^\beta\) at any fixed \(0<\beta<1\), \(\mathcal E_p\le N n^{o(1)}\): each nonzero true raw difference has only \(O_\beta(1)\) divisors in this dyad, so apply the prime number theorem and Markov to the sum over primes. The result below is pointwise conditional on the displayed \(\mathcal E_p\), independently of how the cover is chosen.

**Proposition.** Suppose \(Z\) lies in a union of \(J\) arithmetic progressions of lengths \(L_1,\ldots,L_J\), with \(V=\sum_j L_j\), arbitrary independent offsets and pitches. If \(J\le m/2\), then
\[
       \frac{N}{J}\ll n^{o(1)}(J V\mathcal E_p)^{1/3}.                 \tag{1}
\]
In particular \(J\ge N^{1/4-o(1)}\) when \(V,\mathcal E_p\le N n^{o(1)}\). For a strict raw Sidon input (nonzero signed raw differences each occur once), the stronger conclusion is \(J\ge N^{1/3-o(1)}\) in the same volume regime. The result already excludes one arbitrary short translated progression, or any subpower number of them. It also excludes a near-optimal-volume score box with a dominant direction whose complement can be enumerated in fewer than \(N^{1/4-\epsilon}\) slices and \(o(m)\) slices.

## 1. A true pair receiver for each centered progression

If \(z=D k\), \(0<|k|\le L\), and \(R=z/h\), then \(R\) is an integer. With \(s=x+y\), completion of the square gives
\[
        (3a s+2b)^2+3(a p h)^2=12aR-12ac+4b^2.                         \tag{2}
\]
Thus any fixed \(R\) occurring in this ledger costs \(n^{o(1)}\) true ordered pairs, uniformly in \(p,h\). Indeed the right side is an integer of polynomial height, and \(X_1^2+3X_2^2=K>0\) has \(K^{o(1)}\) integer solutions by factorization in Eisenstein integers. The case \(K=0\) would force \(h=0\). A pair \((s,h)\) fixes the old ordered roots exactly. This norm count does not require factorization of a putative score model.

For any subset of the true pairs assigned to this line, let \(e\) be its squared raw-\(h\) multiplicity. On a dyad \(H\le |h|<2H\) fix \(g=\gcd(D,h)\), using positive gcd. There are \(O(H/g)\) candidate raw differences when nonempty, hence at most \(O(\sqrt{(H/g)e})\) true pairs. Also \(h/g\mid k\), so \(R=(D/g)u\) with nonzero integer \(|u|\le Lg/H\); the norm count gives \(n^{o(1)}Lg/H\) pairs. Combining these two bounds gives
\[
        \#\hbox{pairs in this \(H,g\)}\ll n^{o(1)}(L e)^{1/3},          \tag{3}
\]
because \((Lg/H)\{\sqrt{(H/g)e}\}^{\,2}=Le\). The number of dyads and gcds is subpower; \(D\) can be assumed of polynomial height whenever the line captures any nonzero \(z\), since \(|D|\le |z|\). This proves the entire centered line bound \(\ll n^{o(1)}(Le)^{1/3}\). With one pair per raw difference the first bound is \(H/g\) directly, yielding \(n^{o(1)}\sqrt L\). No lower cutoff on \(|h|\) is needed.

## 2. Remove the offsets on actual root rows, and pool the collision budget

For each native residue \(r\) with an input root, select one true anchor \(x_r\in X_r\). Color each \(x\in X_r\) by one progression containing its actual \((f(x)-f(x_r))/p\). If two distinct input roots have the same color \(j\) in the same original row, their actual chord is a **centered** multiple \(D_j k\) with \(0<|k|\le L_j\), regardless of the progression offset. Integer parts of any real progression with at least two integer hits lie in an integer progression of no greater length (the pitch is rational, and the hit indices form one congruence class), so real pitches cause no problem.

Writing \(m_{r,j}\) for color sizes, the actual selected ordered pairs number at least
\[
        \sum_{r,j}m_{r,j}(m_{r,j}-1)\ge n^2/(pJ)-n\ge N/(2J).
\]
Let \(e_j\) be the squared raw-\(h\) multiplicity of the actual pairs assigned color \(j\), **aggregated across rows**. The subsets of pairs are disjoint, so \(\sum_j e_j\le\mathcal E_p\) even when the same \(h\) occurs in several colors. Sum (3) by Hölder:
\[
   \sum_j (L_j e_j)^{1/3}\le J^{1/3}
                       \left(\sum_j L_j\right)^{1/3}
                       \left(\sum_j e_j\right)^{1/3}.
\]
This proves (1). In the strict Sidon case use \(\sum_j\sqrt{L_j}\le\sqrt{JV}\) instead. It is important not to spend a full independent \(\mathcal E_p\) on every line.

## 3. Why low fold alone does not provide short row coverage

Here is an abstract low-fold polynomial-height obstruction to deriving the cover from the score-set cardinalities alone. It is **not** asserted to be a genuine cubic chord set. Fix a constant \(C>1\), take \(L\to\infty\), take a prime \(B\asymp L^C\), and a dimension \(r\to\infty\), and put
\[
        W=\{\textstyle\sum_{i=0}^{r-1} u_i B^i:|u_i|\le L\},\qquad
        N_0=(2L+1)^r.
\]
For each fixed \(k\), \(|kW|=(2kL+1)^r=N_0^{1+o(1)}\), and the height is
\(N_0^{C+o(1)}\). Yet any AP of \(K\) terms meets \(W\) at most
\[
       N_0^{o(1)}K^{1/C+o(1)}.                                         \tag{4}
\]
To see this, remove the \(B\)-adic factor of the stride. The low digits before the first unit digit are fixed (if there is any hit); if all \(r\) are fixed there is at most one hit. In the remaining digits the index runs bijectively modulo \(B^s\) through every full period, and only \((2L+1)^s\) residues have allowed low digits. This yields the upper bound \((K/B^s+1)(2L+1)^s\). Take \(s\) to be the smaller of the remaining digit count and \(\lfloor\log_B K\rfloor\); if the remaining digit count is smaller, use also the total size of that many digits. Since \(B=N_0^{o(1)}\), (4) follows, uniformly even in the stride. Consequently, by concavity, a cover of \(W\) with total length \(N_0^{1+o(1)}\) needs \(J\ge N_0^{1-o(1)}\) intervals. The remaining issue is to use the square norm and true same-row topology to get beyond rank-one slices, not to assume such slices simply from an abstract Plünnecke bound.


## 4. A separate physical-width obstruction, independent of arithmetic pitch

In the critical regime \(M=n^{2+o(1)}\) and \(E_{\rm raw}(X)\le n^{2+o(1)}\), for any fixed \(\gamma>0\) put \(L=M n^{-\gamma}\). By Cauchy on the raw difference multiplicities, the portion \(X\cap[-L,L]\) has size
\[
 |X\cap[-L,L]|^4 \ll L E_{\rm raw}(X),\quad
 |X\cap[-L,L]|\le n^{1-\gamma/4+o(1)}.
\]
Retain all but these roots and split into the two tails. For fixed genuine source \(x\), neighbor \(y\) has to be in its same residue modulo \(p\). Within either tail its successive possible locations differ by at least \(p\), and \(|f'(u)|\gg_f L^2\) along that tail (assuming \(L\) grows). Thus the actual normalized chord values \((f(x)-f(y))/p\) on that tail are separated by \(\gg_f L^2\). In any real interval of width \(W\) there can be at most \(O_f(1+W/L^2)\) such neighbors per source, covering both tails by an absolute factor. For arbitrary intervals of widths \(W_j\) (with no restrictions on location, pitch, or overlap), their joint true chord count is therefore
\[
       \ll_f n\left(J+\sum_j W_j/L^2\right).
\]
All same-residue pairs on the retained roots supply \(\gg N=nm\) genuine off-diagonal chords by Cauchy. Consequently \(J=o(m)\) and total physical width \(o(mL^2)\) cannot cover \(Z\). This can be applicable even when individual intervals are much too long for the low-volume integer-AP test. At critical scale the width threshold is \(m M^2 n^{-2\gamma}\), far larger than the integer cover length \(N\); its proof uses a true anchor and one-variable monotonicity, not a determinant estimate for false arbitrary \(h,s\) points. As before, such an interval cover is not supplied merely by small additive fold.

**Provenance:** true original score/prime fibers and physical raw-difference receiver; no external submission. This note concerns the genuine normalized chord ledger, not a replacement with raw modular pairs.
