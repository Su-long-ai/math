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


## 5. All composite moduli, and subpower-many much longer progressions

There is also an all-modulus (not merely typical-prime) obstruction in the critical near-Sidon regime. For every integer \(q\) of polynomial height, including \(p\)-power and mixed factors,
\[
        |Z\bmod q|\ \ge\
        n^{-o(1)}\frac{m}{\,1+M/(p q)\,}.                               \tag{5}
\]
In particular it misses no potentially bad high composite modulus \(q\ge M/p\). This lower bound is smaller than a typical optimal projective estimate; it applies to **every** individual modulus \(q\), even one chosen after seeing all of \(X\).

To prove it, for any desired fixed \(\epsilon>0\), remove the roots \(y\) with \(\gcd(f'(y),q)>n^\epsilon\). Uniformly in \(q\) this deletes only \(o(n)\) roots. Indeed, for any divisor \(d>n^\epsilon\) of \(q\), completing the square reduces \(f'(y)\equiv0\bmod d\) to a square congruence with fixed discriminant. If the discriminant is nonzero, there are \(d^{o(1)}\) classes modulo \(d\): away from the finitely many bad primes the roots are simple and there are at most two, and at the finitely many bad primes the larger valuation of the fixed discriminant bounds the extra multiplicity independently of the exponent. If the discriminant is zero, the square root of the modulus forces a linear congruence of modulus at least \(\sqrt d/O_f(1)\). Thus in both cases the bad roots are in \(d^{o(1)}\) classes of modulus at least \(\sqrt d/O_f(1)\). A single class of step \(h\) has at most \(n^{1+o(1)} h^{-1/4}+n^{1/2+o(1)}\) original roots by raw energy and the fact that its actual differences lie in at most \(O(1+M/h)\) values. Sum this at most \(n^{o(1)}\) times over \(d\mid q\). The same deletion can be done for a subpower list of moduli simultaneously.

For a given native residue \(r\), write \(y=r+pt\) and \(G_r(t)=(f(r+pt)-f(r))/p\in\mathbb Z[t]\). Note \(G_r'(t)=f'(y)\) exactly. For any fixed value of \(G_r(t)\bmod q\), after the deletion there are at most \(n^{3\epsilon+o(1)}\) residue classes of \(t\bmod q\). One can see this without any squarefree requirement. Fix the derivative gcd \(d\mid q\) and at a prime \(\ell^k\Vert q\) put \(v=\min(k,v_\ell(G_r'(t)))\). If \(v=0\), there are at most three simple roots of the congruence. If \(v=k\), the trivial \(\ell^k\) bound suffices. For \(0<v<k\), among solutions \(t'\equiv t\bmod\ell^{v+1}\), Taylor expansion shows that
\(v_\ell(G_r(t')-G_r(t))=v+v_\ell(t'-t)\) when \(t'\ne t\); hence the solutions in each such class all agree modulo \(\ell^{k-v}\) and occupy at most \(\ell^v\) classes modulo \(\ell^k\). Taking at most \(\ell^{v+1}\le\ell^{2v}\) initial classes gives \(\le\ell^{3v}\) solutions. Multiply locally and sum over the subpower number of \(d\)'s. This argument works even when \(\ell=p\) since the derivative above is the actual one.

For each actual source \(x\in X_r\), the difference \(z\) belongs to one of \(|Z\bmod q|\) classes and determines \(G_r(t_y)\bmod q\). Each allowed \(t_y\) class has \(O(1+M/(p q))\) true \(y\)'s in the physical range. The retained original rows still provide \(\gg nm\) true chords, so summing this source-wise bound gives (5) after taking \(\epsilon\) arbitrarily small. This eliminates for example a base-prime digital score host whose projection at a scale \(q\asymp M/p\) is \(o(m)\); it does not supply such a modulus from low fold alone.

Combining this modular bound with the **per-source** real width argument gives a useful extension of the AP obstruction. Suppose a subpower list of arbitrary translated arithmetic progressions covers \(Z\), and every progression has length \(L_j\le pM n^{o(1)}\). All their integer pitches \(D_j\) can be taken of polynomial height or the progression has at most one integer hit in the actual score span. Do the preceding derivative deletion for all these strides and also discard \(|y|<M n^{-\epsilon}\). For one original source, the number of true remaining neighbors with \(z\) in progression \(j\) is bounded both by \(n^{O(\epsilon)+o(1)}(1+M/(p|D_j|))\) using its single congruence class, and by \(n^{O(\epsilon)+o(1)}(1+|D_j|L_j/M^2)\) using its physical span in the two monotone tails. Their minimum is at most
\[
     n^{O(\epsilon)+o(1)}
             \left(1+\sqrt{\frac{L_j}{pM}}\right).
\]
Hence all the progressions together would capture at most \(n^{1+o(1)}\) true chords, a contradiction to \(\gg n m\) for fixed \(p=n^{\beta+o(1)}\), \(\beta<1\). The admissible progression length is now about \(pM\), not just \(N=n^2/p\); there is no constraint on total volume in this subpower-row variant. The pooled norm proof above remains useful for polynomially many short rows, where one cannot discard the derivative-exceptional roots independently for every row.


## 6. Genuine CRT control: tiny modular projection is sharp, but its lifted score sets grow

The estimate (5) at \(q\asymp M/p\) really can be sharp even on genuine near-Sidon raw inputs with a positive-density support of actual \(h\). The following construction is **not** a counterexample on the true low-fold branch; its lifted score sets have a proved fixed power of growth.

Take an odd prime \(p\), \(m=p^{\lambda+o(1)}\) for any fixed \(0<\lambda<1\) (so the native exponent \(\beta=1/(1+\lambda)>1/2\)), \(n=pm\), \(N=p m^2\), and choose a prime \(q\equiv2\bmod3\) with \(q\asymp N\). Independently choose \(d_r\bmod q\) for each \(r\bmod p\), and use the \(pm\) true roots \(x_{r,a}\in[1,pq]\) supplied by
\[
        x_{r,a}\equiv r\bmod p,\qquad x_{r,a}^{3}\equiv d_r+p a\bmod q,
            \quad 1\le a\le m.
\]
There is a unique root by the CRT and the bijective cube map modulo \(q\). They are all distinct, the height is \(M=pq\asymp n^2\), and their genuine same-row \(z\)'s have residues exactly \(a-b\bmod q\). Thus \(|Z\bmod q|=2m-1\) for every realization.

The expectations of \(E_{\rm raw}\) and of \(\mathcal E_p\) are \(O(n^2)\) and \(O(N)\), respectively. Here are details, using a mod-\(q\) equality as a necessary test for the true raw equality.

* In a raw additive equality with a row occurring only once, its root modulo \(q\) is conditionally uniform; the probability is \(1/q\). There are at most \(O(p^3)\) row patterns after the old congruence modulo \(p\), and \(m^4\) index patterns. This contribution is \(O(p^3m^4/q)=O(n^2)\).
* If two distinct rows each occur twice, the mod-\(p\) equality forces them to be balanced between the positive and negative shores (since \(p\ne2\)). The two resulting modular differences have independent distributions. For two different indices in a single row, a fixed nonzero difference \(D\) needs a solution of
  \((u+D)^3-u^3=p(a-b)\); it is a genuine quadratic in \(u\), and the row offset is then fixed. Thus the largest atom is at most \(2/q\). A zero difference requires the same input root; coincidences with zeros on both sides are just diagonal.
* If all four roots are in one row, a non-diagonal signed relation among their four modular cube roots occurs with probability \(O(1/q)\). To verify this, work over \(\overline{\mathbb F}_q(T)\) with the distinct linear factors \(T+p a_i\). They are independent modulo cubes by valuations at their distinct zeros. The Kummer extension obtained by adjoining their cube roots has independent cyclic rotations. Hence a nonzero signed linear combination of the cube roots (grouping repeated indices first) is not identically zero. Its norm is a nonzero polynomial of bounded degree in \(T\): a multiplication basis uses each radical to powers \(0,1,2\), has size at most \(3^4\), and its matrix entries have degree at most one in \(T\). Specializing at a modular relation forces the norm to vanish. This accounts for all non-diagonal cases, including repeated indices. The bounds used here have constants independent of the chosen rows and index values.

For \(\mathcal E_p\) the two ordered pairs must individually be within rows. Distinct-row patterns now cost only \(O(p^2m^4/q)=O(N)\), and same-row pairs contribute only \(O(p m^2+p m^4/q)=O(N)\) by the last argument. This proves the two expectation estimates. The \(p m(m-1)\asymp N\) actual off-diagonal chords therefore realize \(\gg N\) distinct raw differences \(h\) in any realization with \(\mathcal E_p=O(N)\).

There is a simultaneous choice for which the additive support of the lifted scores grows by a power:
\[
               |2Z|\ \gg\ N^{1-o(1)}\min(m,p/m).                      \tag{6}
\]
For this claim count equal sums of two normalized scores from the true multiset of off-diagonal chords. Modulo \(q\) this condition fixes one of the eight end indices once the other seven are specified (there is no wrap on the small intervals). If among the four chord rows there is a singleton, condition on the other rows. A specified **true nonzero** normalized score in the singleton has conditional probability at most \(n^{o(1)}/q\): the old two-root divisor bound fixes both original roots up to subpower choices because the raw \(h\) divides \(z\), and for given indices each original root fixes the row offset. Their count in expectation is therefore \(n^{o(1)} p^4m^7/q \ll n^{o(1)}N^3/m\). When no row is a singleton there are only \(O(p^2)\) row patterns, so the mod-\(q\) condition alone bounds this part by \(O(p^2 m^7)=O(N^3 m/p)\). Apply Markov simultaneously to this energy and the two raw budgets. Cauchy on the true multiset gives (6). In particular the selected realizations match the modular obstruction at \(2m-1\) while obeying the genuine dense-\(h\) conditions, and they do not exhibit the required \(N^{1+o(1)}\) fold size. The expectation argument does not rule out specially correlated choices of the row offsets. Modulo-\(q\) compression alone does not remove the entropy of the integer lift.


## 7. Rectify a complete native residue section over a supplied fixed-rank vertical host

This is a distinct conditional lifting statement, not a proof that the true near-sixth stock has such a host. It handles fixed rank without independently coloring along every progression axis.

Let \(S\subset\mathbb Z\) be the actual cubic scores, with a representative \(\alpha_u\in\mathbb Z\) for every residue \(u\in\mathbb Z/p\mathbb Z\) (these may be chosen from a fixed score fold). Suppose one common centered box \(C=\prod_i[-L_i,L_i]\subset\mathbb R^k\), \(L_i\ge1\), carries the two true vertical sets
\[
 \frac{\alpha_u+\alpha_v-\alpha_{u+v}}p\quad\text{for all \(u,v\)},\qquad
 \frac{s-\alpha_{s\bmod p}}p\quad\text{for all \(s\in S\)}.              \tag{7}
\]
Here \(u+v\) is in the residue group, and “carries” means actual membership in \(\ell(C\cap\mathbb Z^k)\) for an integer linear form \(\ell\) with no nonzero lattice kernel vector in \(4C\). Let \(V\asymp_k\prod_i L_i\) be the box volume. Then \(S\) lies in one rank-at-most-\(k\) generalized progression of volume \(O_k(pV)\), with real strides allowed. Thus for fixed \(k\), using the existing sharp fixed-rank cubic occupancy receiver, \(pV=n^{2+o(1)}\) contradicts \(n\) actual roots.

Here is the direct integer-address argument. Write \(c(u,v)\in C\cap\mathbb Z^k\) for the unique address of the first quantity in (7). The real score identity gives the cocycle equation
\[
 c(u,v)+c(u+v,w)=c(v,w)+c(u,v+w)
\]
as an **integer vector** equation, since the difference of the two sides lies in the kernel in \(4C\). Set \(g(u)=p^{-1}\sum_w c(u,w)\in C\). Averaging the identity gives \(g(u)+g(v)-g(u+v)=c(u,v)\). Independently, summing the physical carries in (7) gives \(p\ell(g(u))=\alpha_u\). In particular \(g\) modulo \(\mathbb Z^k\) is a homomorphism of the cyclic residue group. Hence all \(g(u)\) lie in
\[
             \Lambda=\mathbb Z^k+\mathbb Z\boldsymbol v/p
\]
for a single integer vector \(\boldsymbol v\), and the lattice index over \(\mathbb Z^k\) is at most \(p\), not \(p^k\). The second set in (7) now yields \(S\subset p\ell(2C\cap\Lambda)\).

For completeness, this last convex-lattice slice lies in a progression of the stated volume. Scale the box to a fixed Euclidean ball up to rank-dependent constants. The successive minima \(\lambda_i\) of the scaled lattice are \(O_k(1)\) because it contains the scaled integer lattice. Minkowski's second theorem gives \(\prod_i\lambda_i^{-1}\ll_k pV\). Choose independent dual lattice vectors of lengths \(O_k(\lambda_{k+1-i}^{-1})\) by the successive-minima transference inequality. Evaluating these on \(2C\cap\Lambda\) gives an injective set of integer coordinates in boxes of total volume \(O_k(pV)\). Expressing \(p\ell\) as a real linear combination of these coordinates gives exactly the desired progression; no dual-basis integrality is needed when real strides are allowed.

As an example where the completeness condition itself is free, for a strict raw Sidon \(X\) at \(M\asymp n^2\), the true same-residue raw-pair count per \(p\) is \(O(n+M/p)\), so \(|X\bmod p|\gg p\) for \(p\ll n\). In the pure cubic at an inert prime the same is true of the actual score image. A fixed number of its sums of residues covers \(\mathbb Z/p\mathbb Z\) by Cauchy–Davenport, allowing \(\alpha_u\) from that fixed score fold. The needed diagonal carries are then genuine fibres of another fixed score fold, rather than artificially chosen values. One need not assume strict Sidon if the native prime can be chosen in any fixed-width exponent window \([n^{\beta_0},n^{\beta_1}]\), \(0<\beta_0<\beta_1<1\). The direct raw difference divisor budget gives
\[
  \sum_p \log p\left(\sum_{r\bmod p}|X_r|^2-n\right)
         \le n^2\log(2M).
\]
For primes with \(|X\bmod p|\le c_0 p\) in that window the summand is \(\gg n^2\log p/(c_0 p)\) by Cauchy. Hence their total \(\sum\log p/p\) weight is \(O(c_0\log n)\), below the fixed positive proportion of the prime-window weight (or the inert-prime-window weight) for suitably small fixed \(c_0\). Thus a fixed positive fraction in this weight has constant density raw residues, and at least a third as much score density for any fixed cubic after excluding primes at its leading coefficient. A fixed number of score additions is enough at such primes, without a Sidon assumption. If other native tests remove a vanishing proportion uniformly in each dyad of the wider window, their discarded weight is \(o(\log n)\), so this choice can be combined with those tests. The conclusion is not constant density in every individually prescribed prime dyad.

The common proper near-optimal-volume box in (7) is a substantive extra requirement. If only the genuine chord set \(Z\) has a host, an ambient vertical kernel \(K\) with \(|K+Z|\le N n^{o(1)}\) can be Ruzsa-covered by \(n^{o(1)}\) translates of \(Z-Z\); that is not a common proper low-rank host for all carries. Nor do arbitrary source-by-source covers preserve the integer cocycle identity. No such missing supply is claimed here.


## 8. Coarse sparse carry labels under exact local independence

There is a case where the translates in the last paragraph of §7 cost **neither** their number in the rank **nor** a separate \(p\)-index for each step. Suppose the vertical host in (7) is now the image of
\[
 C\times\{w\in\mathbb Z^J:\|w\|_1\le k_0\},\qquad
 (b,w)\longmapsto \ell(b)+\tau(w),\quad
 \tau(w)=\sum_{j=1}^J w_j t_j ,
\]
where \(k_0\) is fixed. Impose exact local independence: the only integral relation \(\ell(b)+\tau(w)=0\) with \(b\in4C,\ \|w\|_1\le4k_0\) is \(b=w=0\). (A cover by separated translates alone is not this assumption.) The automatic case of a list of independent coarse directions has one-hot \(w\) for each carry, so \(k_0=1\), even if \(J\) is growing.

The proof of §7 now gives an integer-address cocycle in dimension \(k+J\). Its averaged coarse part \(g_T(u)\) has \(\ell^1\) norm at most \(k_0\), and modulo \(\mathbb Z^J\) it is the homomorphism \(u\mapsto u\boldsymbol v_T/p\). Only \(O(k_0)\) coordinates of \(\boldsymbol v_T\bmod p\) can be nonzero: each such coordinate contributes a positive absolute constant to
\[
  \mathbb E_u\left\|g_T(u)\right\|_1
  \ \ge\sum_j \mathbb E_u\operatorname{dist}
                          \bigl(u v_{T,j}/p,\mathbb Z\bigr)
\]
by permutation of residues modulo the prime. In every other coordinate the averaged coarse address is itself an integer, and there are only \(J^{O(k_0)}\) possible integer vectors of such bounded \(\ell^1\) norm. The additional address from the second set in (7) costs another \(J^{O(k_0)}\) translates.

The fine coordinates and the \(O(k_0)\) active coarse coordinates still live in a **single** cyclic overlattice of index at most \(p\). Their convex body is \(2C\) times a fixed-dimensional box of bounded side lengths. The same successive-minima construction as in §7 gives a physical progression of rank \(k+O(k_0)\) and volume \(O_{k,k_0}(pV)\), with at most \(J^{O(k_0)}\) translates needed to hold \(S\). For \(J=n^{o(1)}\), fixed \(k,k_0\), and \(pV=n^{2+o(1)}\), sharp cubic occupancy on each translate still contradicts \(n\) actual roots. This improves the case of many unrelated, locally independent coarse shifts. A general Ruzsa covering gives no four-term coarse independence; arbitrary related coarse selectors are not addressed.

**Provenance:** true original score/prime fibers and physical raw-difference receiver; no external submission. This note concerns the genuine normalized chord ledger, not a replacement with raw modular pairs.
