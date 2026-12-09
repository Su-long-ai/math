# Actual two-slot linear banks on an unmarked scalar excess

Let $P(x)=ax^3+bx^2+cx+d$ be a fixed integral cubic, $a\ne0$, and $A\subset[-M,M]\cap\mathbb Z$ the real root dictionary of size $n$, at polynomial height when exponent statements are made. Put $F=\sum_{x\in A}e(\alpha P(x))$, $T=T_8$. The following estimates concern two **literal ordered slots of the original eight-root equality** with their actual prescribed signs. They apply to a real subset of the raw ordered-pair array, not an independently redrawn copy. They refine the [whole-circle linear-footprint calculation](../notes/ordinary-linear-footprint-global-eighth.md) in the sparse pair-relation direction. The different finite-degree weighted package graph theorem is not used.

## 1. A sparse pair relation, with either sign and any slope

Fix nonzero integers $u,v$ and an arbitrary physical relation $\mathcal R\subset A^2$, chosen even after inspecting the whole dictionary, with
\[
        e_0=|\mathcal R|,\qquad H=|\{ux+vy:(x,y)\in\mathcal R\}|.
\]
Then the number of original octets whose designated two slots lie in $\mathcal R$ is
\[
 \boxed{\quad \ll L H^{1/4}e_0^{1/2}T^{3/4}
             +L n^2\sqrt T,\quad L=M^{o(1)} .\quad}            \tag{1}
\]
The final term is only needed for the fixed exceptional signed binary score or the one constant-score raw marker bank explained below. There is no sign conversion of a non-Cartesian pair relation.

Normalize the first slot sign to positive (or conjugate the entire calculation). For $\epsilon\in\{\pm1\}$ the actual score is $\omega=P(x)+\epsilon P(y)$. Define
\[
 W_\ell(\alpha)=\sum_{\substack{(x,y)\in\mathcal R\\ux+vy=\ell}}
             e(\alpha\omega),\qquad W=\sum_\ell W_\ell .
\]
Remove the affine-centred zero-score exception before the calculation: writing $z=3ax+b$ gives $27a^2P(x)=z^3+(9ac-3b^2)z+c_0$, with $c_0$ fixed. When the centred signed binary score $27a^2\omega-(1+\epsilon)c_0$ is zero, there are at most $3n$ physical pairs. Every other exact binary score has $L$ physical lifts, by dividing by its nonzero centred linear sum or difference and then solving a univariate quadratic. For $|u|=|v|$, on the usual raw-sum bank with score $P(x)+P(y)$ there may also be one raw sum $h$ with $3ah+2b=0$, on which the score is constant; delete its at most $n$ pairs too. Each of these deletions costs $O(nT_6)\le Ln^2\sqrt T$ original octets by exact Fourier counting, not $O(n)$ arbitrary rows. The resulting $W$ retains the notation $e_0,H$ for upper bounds.

We show
\[
                         \int |W|^4\ll L H e_0^2.             \tag{2}
\]
Divide $u,v$ by their gcd. If a reduced coefficient exceeds $2M$, the marker is injective and $H=e_0$ on the initial relation; use $\|W\|_\infty\le e_0$ and $\|W\|_2^2\le L e_0$. Otherwise all coefficients below are of polynomial height. Pointwise $|W|^2\le H\sum_\ell |W_\ell|^2$. The zero coefficient of the bank sum is $O(e_0)$, since on one literal marker line the score is a nonconstant cubic except when $|u|=|v|$, where it is a nonconstant quadratic or the gate already removed. Write $C(t)$ for its coefficients. A true nonzero score difference $t$ within one raw bank has
\[
 (x-z,y-w)=(vj,-uj),\quad j\mid t,\ j\ne0,\quad
 S=3a(x+z)+2b,\quad V=3a(y+w)+2b
\]
for the actual two pair records. Completing squares as in the whole-footprint identity gives the norm
\[
 vS^2-\epsilon uV^2
   =12at/j-v(C_0+3a^2v^2j^2)+\epsilon u(C_0+3a^2u^2j^2),
 \qquad C_0=12ac-4b^2 .
\]
If the right side is nonzero, a prescribed value gives $L$ integer pairs of polynomial height, for **either** sign of this norm. Indeed factor as an integer norm of $vS+\sqrt{\epsilon u v}\,V$ in a quadratic field, or as two distinct linear factors when split. For a real quadratic field the generators of each ideal are counted in a bounded logarithmic unit box, with uniform degree-two separation by Northcott; this is a polylog factor. There are $L$ ideals and choices of $j$. If the right side is zero and $\epsilon u v$ is not a positive square, the only centred pair is $(0,0)$.

On the remaining split zero-norm branch, $S=\lambda V$ for one of two fixed rational signs, $\lambda^2=\epsilon u/v$. Holding the **first actual pair** $(x,y)$ fixed gives
\[
       3a(2x-vj)+2b =\lambda(3a(2y+uj)+2b).
\]
This has at most one $j$ for each sign unless $v+\lambda u=0$, which requires $|u|=|v|$. With unequal slopes the total number of actual exceptional lifts **summed over $t$**, not a claimed uniform per-$t$ bound, is at most $2e_0$. With equal absolute slopes both usual raw-bank directions have the familiar direct factorizations for the two mismatched signs. On $h=x-y$ for the signed score difference, the difference of two scores is $h(y-y')(3a(y+y'+h)+2b)$; on $h=x+y$ for the signed score sum it is $-(3ah+2b)(x-x')(h-x-x')$. Their nonzero values are globally divisor-thin. The definite choices already obey the quadratic norm argument.

Multiply the pointwise bank inequality by $|W|^2$. The Fourier coefficients of $|W|^2$ have total mass at most $e_0^2$ and every coefficient at most $L e_0$, by the live binary score fibre bound. Thus $O(e_0)$ zero-bank mass and $O(e_0)$ total split-exception mass cost $L e_0^2$; uniformly $L$ other nonzero-bank coefficients cost the same. This proves (2). The original other six slots contribute a product of powers of $F,\overline F$ of modulus $|F|^6$. Hölder now yields (1).

## 2. Simultaneous true arithmetic windows and gap-density pruning

Take $u=1,v=-1$ and **one union** of ordinary gap lists. In particular let $\mathcal D$ be any genuine set of step sizes (possibly selected after seeing all of $A$), with chosen residue-window index widths $H_d$. A pair is forbidden only when
\[
              x-y=dj,\qquad 0<|j|\le H_d
\]
for at least one $d\in\mathcal D$. Its ordinary-support count is at most $2\sum_{d\in\mathcal D}H_d$, or less using actual union size. Its real pair count is the actual union $e_0$, not $n^2$ per selected step. Apply (1) to that one relation and finite-union the 28 authentic pairs of octet slots. Pair repeats are paid by $Ln^2\sqrt T$. In particular when $T\ge n^{5+\delta}$, arbitrary simultaneously selected steps with $\sum_d H_d\le n^{1+\delta-\eta}$, for fixed $\eta>0$, give a power-small removal for the whole original mass. With one step $d=1$ this keeps original actual octets whose 28 ordinary gaps are all larger in magnitude than $n^{1+\delta-\eta}$. For a single step with real raw pair population $e_d\ll n^2$, the admissible width can instead be as large as $n^{5+\delta-\eta}/e_d^2$. No extra graph-degree price appears. Distinct arbitrary linear slopes do not share one marker and cannot all be merged in this way.

For one fixed marker choose globally any actual gap family $\mathcal H$ on this same dictionary. Its normalized pair marginal (the eight-root counting probability with two designated positions) on $\mathcal H$ is at most
\[
              L\bigl(|\mathcal H|e(\mathcal H)^2/T\bigr)^{1/4}
                       +L n^2/\sqrt T .
\]
In particular raw gaps with actual pair occupancy $r_A(h)\ge R$ have $\#\mathcal H\le n^2/R$ and $e(\mathcal H)\le n^2$. Thus all high-multiplicity raw differences with $R\ge n^{1-\delta+\eta}$ can be simultaneously removed from every physical slot pair at power-small cost. On a sparse raw-gap family with occupancy bounded by $R$, the first term is instead at most $L(R^2|\mathcal H|^3/T)^{1/4}$. These are true pair-separation/occupancy consequences of the original scalar excess, not a prime-name forecast chosen after the other six roots.

## 3. Extremal input regularity for many genuinely commensurate packages

One independent use of a truly minimal or ratio-extremal input is a density prohibition for **unions** of coherent packages. Suppose the input meets the deletion inequality
\[
 \|F_{A\setminus B}\|_8\le \|F_A\|_8(1-|B|/n)^{5/8}
 \quad (B\subset A).
\]
For instance this holds when $A$ maximizes $T_8(A)/|A|^5$ within the allowed subsets of a fixed ambient dictionary. A minimal counterexample to a fixed common-constant size-power threshold gives the analogous bound with the larger exponent. By Minkowski any $B$ of size $b_0$ has $T_8(B)\gg T(b_0/n)^8$. Therefore the true footprint upper $T_8(B)\le L b_0^4 |B-B|$ enforces
\[
        b_0\ll L\, n^{(3-\delta)/4}|B-B|^{1/4}
                 \qquad (T\ge n^{5+\delta}).                 \tag{3}
\]
Extremality is a hypothesis of (3), not of (1)-(2). Passing to an extremal subset at fixed ambient $M$ may change the relation $M\asymp n^2$; one must separately preserve critical height if a sequel needs it.

In particular a union of $k$ actual residue intervals of common step $d$, index widths at most $H_0$, and raw start set $P_0$ has
$|B-B|\ll (1+H_0)|P_0-P_0|\le (1+H_0)k^2$. This works with disparate starts, not a single progression covering the union. For genuinely dense disjoint windows $b_0\asymp kH_0$, (3) improves the naive bound from $k$ separate paid pieces:
\[
                      b_0\ll L\, k^{1/3}n^{1-\delta/3}.
\]
More generally for different exact positive steps $d_i$, and pairwise reduced ratios $d_i/g_{ij}:d_j/g_{ij}=u_{ij}:v_{ij}$ with $g_{ij}=\gcd(d_i,d_j)$, the true mixed raw footprint is at most $\min(b_i b_j,1+u_{ij}H_i+v_{ij}H_j)$. Sum over $i,j$ in (3). This is a direct check on original commensurate packets, and it does not exclude two low-footprint components at very large reduced relative slope via a spurious small footprint. Nor does it imply such packages cover the unrestricted residual.

The above tests are for true physical configurations and early pair relations. An arbitrary forbidden relation selected independently for each hidden six-root remainder, or the minor-circle difference kernel with all old eighth weights, has a different normalization. No automatic transfer to those measures is claimed.
