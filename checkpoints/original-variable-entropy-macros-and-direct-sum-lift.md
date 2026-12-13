# Variable radix entropy macros, physical carry, and a product-prefix lift

Status: rigorous structural consequences of small entropy doubling, and a
conditional product receiver. No estimate for the unrestricted cubic eighth
moment follows here. In particular the product hypothesis of the receiver is
not furnished by the entropy theorem.

## 1. True integer input and variable blocks

Let \(X,X'\) be independent with the same finite-support integer law. Translate
the support to \([0,2^N)\), and set \(Z=X+X'\) as an **integer**, not a residue.
Write \(d=H(Z)-H(X)\ge0\) in nats. For a uniform set \(Y\) this is at most
\(\log(|Y+Y|/|Y|)\). The bit deficits
\[
 \iota_j=I(\operatorname{bit}_j(X);Z\mid X\bmod 2^j)
\]
are nonnegative and sum to \(d\), since \(H(Z\mid X)=H(X)\). For each bit also write \(e_j=H(Z_j\mid Z_{<j})-H(X_j\mid X_{<j})\),
where the subscript here means a single bit. Identity (2) below, first
applied at bit width one, gives \(e_j\ge0\) and \(\sum e_j\le d\).
Use a sufficiently small absolute threshold \(\eta>0\). Isolate every
bit with \(e_j+\iota_j>\eta\). On each remaining run form consecutive
maximal blocks of combined \(e_j+\iota_j\) deficit at most \(\eta\). Each two adjacent such blocks on a run have combined
deficit greater than \(\eta\); the isolated bits number at most \(2d/\eta\).
There are therefore \(r=O_\eta(1+d)\) blocks, with no upper bound needed on
their physical widths.

For a block of width \(b\) starting at bit \(s\), write \(P=2^s,\ Q=2^b\),
and let \(u=X\bmod P,\ v=X'\bmod P,\ \zeta=Z\bmod P\). Let \(X_i,X_i',Z_i\)
be the corresponding block digits, and \(U_u\) the conditional law of
\(X_i\) given prefix \(u\). Exactly, in \(\mathbb Z/Q\mathbb Z\),
\[
 Z_i=X_i+X_i'+\kappa(u,v),\qquad
 \kappa(u,v)=(u+v-\zeta)/P\in\{0,1\}.                     \tag{1}
\]
The two input digits are independent given \(u,v\). Let \(d_{\rm ent}\) be
the entropic Ruzsa distance defined using the difference of independent
variables, and set
\[
 D_i=\mathbb E_{u,v}d_{\rm ent}(U_u,-U_v),\qquad
 J_i=I(Z_i;u,v\mid \zeta).
\]
The exact identities are
\[
 H(Z_i\mid\zeta)-H(X_i\mid u)=J_i+D_i,\qquad
 \sum_i(J_i+D_i)=H(Z\bmod 2^N)-H(X)\le d.                 \tag{2}
\]
Indeed translation by the carry does not change the convolution entropy
given \(u,v\); the two conditional input entropies appear with equal
averages. The stated sums telescope. One also has \(D_i\le I(X_i;Z\mid u)\):
given \(u\), the lower output \(\zeta\) is independent of \(X_i\) and
determines \(v\); then retain only the information in \(Z_i\).
Both formulas retain the true integer channel; (2) loses only the last
overflow bit. In particular at *any* contiguous block \(D_i+J_i=\sum e_j\)
over its bit indices, and the chosen partition bounds both carry leakage
and digit-deficit by \(\eta\) on each good block.

### Common subgroup in a whole macro

By the Ruzsa triangle inequality through a third independent \(-U_w\),
\(\mathbb E_{u,v}d_{\rm ent}(U_u,U_v)\le2D_i\). Pick an anchor with
\(\mathbb E_ud_{\rm ent}(U_u,U_*)\le2D_i\), so
\(d_{\rm ent}(U_*,U_*)\le4D_i\).
On a good block apply Green–Manners–Tao, [Sumsets and entropy revisited,
Proposition 1.3](https://arxiv.org/html/2306.13403v3), at this last small
distance. It supplies one subgroup \(H_i\) of the full macro group
\(\mathbb Z/Q\mathbb Z\), not a prefix-dependent subgroup. The triangle
inequality yields
\[
            \mathbb E_u d_{\rm ent}(U_u,U_{H_i})\ll D_i .
\]
On each isolated one-bit block choose \(H_i=\{0\}\), with bounded loss.
Thus the sum over all the blocks is \(O_\eta(d)\). The same statements
for \(Z=X-X'\) use \(D_i=\mathbb E d_{\rm ent}(U_u,U_v)\) directly and
\(\kappa\in\{-1,0\}\).

## 2. Triangular reference measure and true sum menus

Let \(Q_i\) be the block radix, \(L_i=|H_i|\), and \(g_i=Q_i/L_i\).
Write a canonical input block digit \(X_i=A_i+g_i T_i\), with
\(0\le A_i<g_i\) (inactive) and \(0\le T_i<L_i\) (active).
For any block law \(U\), uniform convolution within the coset gives
\[
 2d_{\rm ent}(U,U_{H_i})
 = H(U\bmod H_i)+\log L_i-H(U\mid U\bmod H_i).
\]
If \(S_i\) denotes the true lower input prefix, both summands yield
\[
 \sum_iH(A_i\mid S_i)+
 \sum_i\bigl(\log L_i-H(T_i\mid S_i,A_i)\bigr)=O_\eta(d).  \tag{3}
\]
The two sums are nonnegative separately. In particular
\(\sum_i\log L_i=H(X)+O_\eta(d)\).

Construct a reference law \(\mathcal Q\) recursively: given the current
actual-digit prefix, select \(A_i\) by its true conditional kernel and
then independently select \(T_i\) uniformly on its whole interval. At
prefixes absent from \(X\) give the kernel any normalized value. The
active labels under \(\mathcal Q\) are globally an independent product,
though the inactive labels can depend on the entire earlier prefix.
The true law \(P_X\) is absolutely continuous with respect to
\(\mathcal Q\), and the exact chain rule gives
\[
 D_{\mathrm{KL}}(P_X\|\mathcal Q)=
 \sum_i\bigl(\log L_i-H(T_i\mid S_i,A_i)\bigr).
\]
Even the actual decompositions of typical integer sums have this common
reference:
\[
 \mathbb E_Z D_{\mathrm{KL}}(P_{X\mid Z}\|\mathcal Q)
 = I(X;Z)+D_{\mathrm{KL}}(P_X\|\mathcal Q)=O_\eta(d).
\]
None of these KL bounds asserts small total-variation distance.

For \(Z_i=A_i^Z+g_iT_i^Z\), the low part \(A_i^Z\) is determined by
\(A_i,A_i'\) and the two raw prefixes in (1). Consequently
\[
 H(A_i^Z\mid Z\bmod 2^{s_i})
 \le J_i+2H(A_i\mid S_i),                               \tag{4}
\]
by adding the raw prefixes to the conditioning information, then applying
data processing for \(A_i^Z\) versus \(Z_i\). The sum is \(O_\eta(d)\).

There is also an exact relation between the true sum and the **ordinary
integer** vector sum of the two active addresses:
\[
 T_i^Z\equiv T_i+T_i'
      +\left\lfloor\frac{A_i+A_i'+\kappa(u,v)}{g_i}\right\rfloor
                   \pmod {L_i}.                        \tag{5}
\]
The new carry has only two choices. Given the whole active sum vector
\(V=T+T'\) and the preceding true output prefix, the next output active
label has at most two choices; the extra final top bit also costs at most
\(\log2\). By (4) and the chain rule,
\[
 H(Z\mid V)=O_\eta(1+d).
\]
Conversely, for given \(Z\) each \(V_i\) has at most four possibilities
(two modular carries, at most two ordinary lifts into \([0,2L_i-2]\)).
Hence \(H(V\mid Z)\le r\log4\). No identification of physical sums via a
modulus is used.

**Uniform menus on real pairs.** Encode each inactive \(A_i\) by a
conditional Shannon prefix code for the law given the actual earlier
prefix, and concatenate. Average bit length is bounded by
\(r+(\log2)^{-1}\sum_i H(A_i\mid S_i)=O_\eta(1+d)\).
Given the active address and the concatenated tape, the sequential
decoder reconstructs the original \(X\). In particular one tape contains
at least \(\exp(-O_\eta(1+d))\) of the true input mass. A tape is not the
literal inactive digit vector; its decoded values can depend on earlier
active labels. With the analogous output tape from (4), Markov shows
that at least \(3/4\) of the independent real pairs have an output tape of
length \(O_\eta(1+d)\). Given the exact vector \(V\), a short tape, the
carry bits of (5) and the top bit, their actual \(Z\) is uniquely decoded.
Thus for **each** integer \(V\) there is one menu of
\(\exp(O_\eta(1+d))\) true \(Z\) values which together cover at least
\(3/4\) of all original pairs (not necessarily \(3/4\) in each \(V\)
fibre). This menu permits nonlinear triangular dependence.

**Fixed-fold comparison.** If \(Y\) is the original support and
\(\mathcal D(Y)\) its entire raw block-digit vectors, for any fixed
nonnegative \(k,\ell\) with \(k+\ell\ge1\),
\[
 |k\mathcal D(Y)-\ell\mathcal D(Y)|
 \le (2k+2\ell+1)^r\,|kY-\ell Y|.
\]
For a fixed physical signed sum, at each boundary the preceding
prefixes contribute a signed integer carry in \([-\ell,k]\).
The raw digit-sum vector is determined by that carry sequence and the
given physical sum, including its top quotient. The upper bound does not
depend on the largest radix.

## 3. Conditional receiver on an actual product of true intervals

Here is an absolute-constant linear lift **if the input prefix really is
the uniform product**; arbitrarily long interval axes are allowed. Let
\(T,T'\) be independent uniform on \(B=\prod_j[0,L_j-1]\), let \(c:B\to G\)
for any abelian group \(G\), and suppose
\[
 H(c(T)+c(T')\mid T+T')\le\varepsilon.                   \tag{6}
\]
All conditioning uses the ordinary integer coordinate sums. Then for
some \(c_0,h_j\in G\),
\[
      \Pr_{T\in B}\bigl[c(T)\ne c_0+\sum_j T_jh_j\bigr]
                        \ll\varepsilon                 \tag{7}
\]
with an absolute constant independent of the rank and radices.

Choose a modal predictor in (6), whose failure is at most
\(\varepsilon\) by \(1-\max p\le H(p)\). Randomly swapping any subset of
coordinates between \(T,T'\) preserves both the input law and the true
coordinate sum; the coordinate-swap test thus fails with probability at
most \(2\varepsilon\). Apply Bogdanov–Prakriya, [Direct Sum and partitionability
testing over general groups, Theorem 1](https://doi.org/10.4230/LIPIcs.ICALP.2021.33).
Their test works for arbitrary product distributions and abelian target
groups and gives distance \(O(\varepsilon)\) to \(g(T)=\sum_j g_j(T_j)\).

Now condition on \(T+T'\) and draw an independent resplitting \(U,U'\)
with that same integer sum. All four individual marginals remain uniform;
the modal predictor and the distance just proved give
\[
 \Pr[g(T)+g(T')\ne g(U)+g(U')]\ll\varepsilon .
\]
The errors \(\Delta_j=g_j(T_j)+g_j(T_j')-g_j(U_j)-g_j(U_j')\) are
independent across coordinates. A partial sum over any set of coordinates
is a difference of two iid laws conditional on the corresponding sum
vector; therefore its largest atom is at zero, by Cauchy–Schwarz and
averaging. Convolution of independent partial sums shows
\(\Pr(\sum_{j\in J}\Delta_j=0)\ge\Pr(\sum_j\Delta_j=0)\) for every \(J\).
Writing \(p_j=\Pr(\Delta_j\ne0)\), each is \(O(\varepsilon)\).
If their sum were larger than a suitable constant times \(\varepsilon\),
take a shortest initial segment passing this threshold. Its sum of
\(p_j\)'s is still \(O(\varepsilon)\), but by independence the probability
of exactly one nonzero is at least
\((\sum p_j)(1-\sum p_j)\), a contradiction for small enough
\(\varepsilon\). Thus \(\sum_j p_j\ll\varepsilon\).
Large \(\varepsilon\) in the theorem is trivial by enlarging the constant.

### Absolute one-dimensional correction

For one interval \(I=[0,L-1]\) and \(a:I\to G\), write \(p\) for the
same-sum-resplitting failure. The weighting of every admissible ordered
quadruple is \(1/(L^2r_s)\ge L^{-3}\), where \(r_s\) is the number
of ordered splits of the sum \(s\). For every integer \(h\) with
\(|h|\le m=\lfloor L/5\rfloor\), let \(\phi(h)\) be a modal value of
\(a(x+h)-a(x)\) on valid \(x\); its modal error is \(\xi(h)\).
Nonmodal probability is no more than the difference-disagreement
probability at two independent valid \(x\). The admissible quadruples
parametrized by \((h,x,y)\) as
\((x+h,y;x,y+h)\) are distinct, so
\[
 \sum_{|h|\le m} (L-|h|)^2 \xi(h)\le pL^3.
\]
There are \(O(pL)\) increments which are not good, where good means
\(\xi(h)\le1/40\). On good increments the mode is unique. If \(h,k,h+k\)
are good in \([-m,m]\), an actual common starting point exists for all
three prescribed differences (at least \(L-2m\) starting points before
excluding at most \(3L/40\)). Telescoping gives
\(\phi(h+k)=\phi(h)+\phi(k)\).

Here and below take \(p\) smaller than a sufficiently small absolute
constant or else the asserted distance bound is trivial. For
\(|t|\le\lfloor m/8\rfloor\) define
\(\Phi(t)=\phi(u+t)-\phi(u)\), choosing good \(u,u+t\) with
\(|u|\le\lfloor m/4\rfloor\). The value is independent of \(u\): given
two candidates \(u,v\), choose \(w\) in the same short interval with
\(w,w+t,w-u,w-v\) all good and use the exact addition rule to compare
them. The bounds on the intervals put all increments in \([-m,m]\).
The number excluded is \(O(pL)\), so the choice is possible (uniformly
for all sufficiently large \(L\)). For \(t,s,t+s\) in the smaller
interval, choose \(u\) with \(|u|\le\lfloor m/8\rfloor\) and
\(u,u+t,u+t+s\) good; then
\(\Phi(t+s)=\Phi(t)+\Phi(s)\) by telescoping. Thus
\(\Phi(t)=t\Phi(1)\), and it equals \(\phi(t)\) at good \(t\) in that
interval. It follows that \(a(x)-x\Phi(1)\) disagrees on only
\(O(pL^2)\) ordered pairs of the indicated short differences. Partition
the interval into a bounded number of consecutive intervals of
comparable length with adjacent unions of diameter at most
\(\lfloor m/8\rfloor\). Within each, the modal failure is \(O(p)\);
the modes of adjacent intervals must coincide, since otherwise their
cross-pair disagreements alone are \(\gg L^2\). Hence the common
mode is a valid affine intercept outside \(O(pL)\) points. The finitely
many small \(L\) are handled by the minimum nonzero test probability
\(L^{-3}\) and exact telescoping at \(p=0\).
Apply this correction to each \(g_j\) and union-bound by \(\sum_j p_j\);
this proves (7).

In a possible carry application, suppose the actual lower prefix has
already been lifted to an affine function of \(T\) modulo the next
boundary \(P\). Subtract the **integer** affine lift before reading
the residual inactive label \(c(T)\) in its next quotient. When two
coordinate sums are equal, the real affine lift has the same sum, so no
unknown lower carry may be discarded in comparing \(c(T)+c(T')\).
For a supplied uniform product \(T\), a small entropy bound (6) for
these corrected labels therefore gives an actual affine correction via
(7), not merely an affine graph modulo the address box.

## 4. Remaining point

The product reference \(\mathcal Q\) above is not the original input.
For \(d=o(\log n)\), the short input tape can give an actual address
subset of subpower density in its product host, not a full product or
even a constant-density product. In that regime independent product
swaps can leave the true subset, and (6) cannot be transferred by
using the KL bound alone. Also, the short output menu is not a
deterministic integer lift. What is still needed is a relative
stability or true smoothing argument converting the original
triangular/tape data and low folds into a physical linear chart (or
another Fourier-usable receiver). No stochastic reference point is
credited as an original root or an original score.


## 5. Adjacent carry obstruction and common cyclic Fourier mode

Use the notation of the entropy macros. For a fixed macro \(i\), a
context \(\alpha\) denotes the earlier true prefix and its current
inactive label \(A_i\). Conditioned on the two independent contexts
\(\alpha,\beta\), the active block labels \(t,u\) are independent on
\([0,L_i-1]\), with relative entropy to the uniform product costing,
on average, \(O(D_i)\) on a good macro. For any bounded nonnegative loss
\(a\le1\), comparison between the true conditional law \(P\) and the
uniform product \(Q\) satisfies
\[
 \mathbb E_Q a\le 2\mathbb E_P a+2D_{\rm KL}(P\|Q).
                                                                    \tag{8}
\]
This follows by the weighted \(L^2\) triangle inequality for
\(\sqrt P,\sqrt Q\) and squared Hellinger bounded by KL. The reverse
comparison has the same Hellinger remainder and so also uses this
direction of KL. No global change of measure through the full sparse
prefix is made.

If \(j=i+1\), \(L_i>1\) and \(g_j>1\), then the two good-macro estimates
have the absolute obstruction
\[
                  D_i+D_j+J_j\gg 1.                              \tag{9}
\]
In particular with threshold \(\eta\) sufficiently small, a good active
macro cannot be immediately followed by a good macro with a low inactive
bit. To see this, replace the first inactive bit of the actual \(j\)-th
digit on each shore by its modal value \(c_\alpha(t)\) or \(c_\beta(u)\)
given the full lower prefix; the expected errors cost \(O(D_j)\) by (3).
Predict the corresponding output inactive bit by a mode given the
actual output prefix before \(j\). Its error costs \(O(D_j+J_j)\) by
(4). For fixed \(\alpha,\beta\), move to the uniform product at cost
\(O(D_i)\) via (8). Write \(L=L_i\), even, and compare the four cases
\((t+\epsilon L/2,u+\epsilon' L/2)\) for
\(t,u\in[0,L/2-1]\) and \(\epsilon,\epsilon'\in\{0,1\}\).
The \(00\) and \(11\) cases have identical lower physical output and their
carry into \(j\) differs by one. The \(10\) and \(01\) cases have the same
integer sum and the same carry. If the modal predictions hold in all
four, their two equations in \(\mathbb F_2\) require
\(\Delta c_\alpha+\Delta c_\beta=1\) and
\(\Delta c_\alpha-\Delta c_\beta=0\). This is impossible.
The four cases partition the uniform product, so failure there is at
least \(1/4\), proving (9).

Here is a different, true Fourier interface even when the next macro
is not good. Write \(W_{\alpha,t}\) for the physical integer suffix
of \(X\) above macro \(i\) and let
\[
 G_\alpha(t;\theta)=e(\theta t/L)\,\mathbb E e(\theta W_{\alpha,t}),
 \qquad e(y)=e^{2\pi i y}.
\]
At a context with no true support for a given \(t\), give that suffix
any normalized finite law; the comparison (8) pays the invented
test points, and they are **never counted as original points**.
Given \(\alpha,\beta\), the current output active label is
\(m\equiv t+u+b_{\alpha\beta}\pmod L\) with \(b_{\alpha\beta}\in\{0,1\}\).
If \(s=t+u\) is known, all lower physical output and its carry into the
suffix are determined. Conditioning on the true lower output fixes
the other prefix, and additionally conditioning on the other inactive
label costs at most \(H(A_i'\mid S_i')=O(D_i)\). Thus
\[
 I(t;Z\mid\alpha,\beta)\le \iota_i+O(D_i),
 \qquad \iota_i=I(X_i;Z\mid S_i).
\]
One also has the **same ordinary sum** refinement
\[
 I(t;W_{\alpha,t}+W_{\beta,u}\mid s,\alpha,\beta)
        \le \iota_i+O(D_i).                                 \tag{10}
\]
Indeed \(m\) is an observation of \(Z\) given contexts; given \(m,t\)
one can recover the unique \(u\in[0,L-1]\), hence \(s\). The chain rule
gives \(I(t;Z\mid m,\alpha,\beta)
=I(s;Z\mid m,\alpha,\beta)+I(t;Z\mid s,\alpha,\beta)\).
For fixed \(s\) the integer carry into the suffix is fixed, so removing
it gives (10).

For a fixed real \(\theta\), instead keep \(m\). The product
\(G_\alpha(t;\theta)G_\beta(u;\theta)\) is the conditional Fourier
reading of the output suffix, times a phase depending only on \(m\)
and the two contexts. This follows by comparing \(t+u\) with its
canonical representative \(m-b_{\alpha\beta}\): the integer difference
of the two quotients is exactly the carry. Pinsker for the conditional
joint-output law versus its mixture given \(m,\alpha,\beta\) bounds,
on average, the squared difference from a predictor depending only
on these. The cost is \(O(\iota_i+D_i)\). After (8), on the uniform
product the optimal least-squares predictor is the cyclic convolution
of \(G_\alpha,G_\beta\) on \(\mathbb Z/L\mathbb Z\), with the known
shift \(b_{\alpha\beta}\). Write \(\widehat G_\alpha(j)\) for its
normalized finite Fourier coefficients, and define
\(e_j(\theta)=\mathbb E_\alpha|\widehat G_\alpha(j;\theta)|^2\)
and \(E(\theta)=\sum_j e_j(\theta)\).
Averaging over the two independent original contexts and using
Parseval proves
\[
              E(\theta)^2-\sum_j e_j(\theta)^2
                       \ll\iota_i+D_i.                        \tag{11}
\]
Consequently one shared mode contains all but
\(O((\iota_i+D_i)/E(\theta))\) of the energy. The mode is unique and
locally constant wherever \(E(\theta)\ge c\) for fixed
\(c^2\gg\iota_i+D_i\), by the strict largest-atom margin and
continuity. Because the suffix is integer,
\(G_\alpha(t;\theta+1)=e(t/L)G_\alpha(t;\theta)\), so the unique mode
increases by one modulo \(L\) over an integer change of \(\theta\).
When \(L>1\) this forces a drop below the indicated high threshold
somewhere in every full period. It does not bound the number of
components or give a common real slope across them.

### Exact conditional uniformity

For clarity, the exact version of (10), on a full eligible interval
\(t,u\in[0,L-1]\) with \(L\ge3\), has a stronger conclusion under a
uniform original \(X\). Suppose every pair convolution of the
conditional suffix laws for fixed contexts and fixed ordinary sum is
identical across all its splits, and all sections are nonempty. Those
suffix laws are uniform on finite integer sets. Their minimal support
points are affine in \(t\), of common slope across the contexts, by
comparing the least support point at consecutive splits. Subtract the
minima and form the ordinary support polynomials \(P_{\alpha,t}\)
with coefficients in \(\{0,1\}\) and constant coefficient one.
Comparison of the constant coefficients of the normalized
convolutions cancels their denominators, so
\[
 P_{\alpha,t+1}P_{\beta,u}=P_{\alpha,t}P_{\beta,u+1}.
\]
In formal power series all successive ratios equal a common
\(R\) of constant coefficient one. If \(R\ne1\), at the first positive
degree \(k\) whose coefficient \(c\) is nonzero, the coefficient of
\(P_{\alpha,t}\) equals \(a+t c\), impossible in \(\{0,1\}\) for
\(t=0,1,2\). Thus \(R=1\) and the suffixes are exact translates.
This uses the least support coefficient, whose true mass can be
arbitrarily small. The next section shows why a robust one-slope
conclusion does not follow.

## 6. True uniform periodic carry defeats all single real slopes

Let \(L=2^{2m}\), \(q=2^m\), \(J=\lceil(\log L)^2\rceil\), and take
an integer \(B>4J\) with \(B=O(J)\). Use \(T\) uniform on \([0,L-1]\)
and \(U,V\) independent uniform on \([0,J-1]\), and set
\[
 W_t=B((t\bmod q)+qV)+U,\qquad X=T+L W_T .
\]
These are uniform **true integers** \(X\) on a set \(Y\) of exactly
\(LJ^2\) points (all three indices decode). Its physical diameter is
\(O(L^{3/2}J^2)\). In every fixed-fold integer sum, first fix the true
sum \(s\) of the \(T\)'s. Its residue modulo \(q\) fixes the coarse
residue, with only a bounded integer carry into the sum of the \(V\)'s.
The \(V\)- and \(U\)-sums each have \(O(kJ)\) possible readings, hence
\(|kY|\ll k^3|Y|\), in particular \(d=O(1)\).

The low macro of width \(\log_2 L\) is fully active. In its original
channel \(Z=X+X'\), set \(s=T+T'\) and \(a=s\bmod L\). Then \(a\) is
independent of \(T\). Given \(T,T'\), the quotient above that macro is
\[
 B((a\bmod q)+q(V+V'+c_q))+U+U'+c_L,
 \qquad c_q,c_L\in\{0,1\},
\]
with \(c_q\) the carry of the two residues modulo \(q\), and \(c_L\)
the top carry of the low macro. Each of the two known shifts changes
a triangular sum of uniforms by \(O(1/J)\) in total variation
(the triangular law is unimodal with max atom \(1/J\)). Its output
law is therefore \(O(1/J)\) in total variation from the corresponding
law with both carries zero, which depends on \(a\) alone. All outputs
are in an alphabet of polynomial cardinality in \(L\), and the
entropy-continuity inequality bounds both the mixture entropy and the
average conditional entropy variation by
\(O((\log L+\log J)/J)\). Thus \(I(T;Z)\) and the same-s leakage (10)
tend to zero. This is not merely a model with artificial residues, or
one with the carry erased.

In contrast, **every** real slope \(b\) leaves large actual information:
\[
 I\bigl(s; W_T+W_{T'}-\lfloor bs\rfloor\bigr)
                   \ge \tfrac12\log L-O(\log J).             \tag{12}
\]
Indeed write the corrected tail as \(A_s+N_s\), where
\(A_s=B(s\bmod q)-\lfloor bs\rfloor\) and all possible \(N_s\)
belong to one set of \(O(J^2)\) integers from the two triangular
sums and the coarse carry. When \(|B-b|\ge1\), for fixed
\(\lfloor s/q\rfloor\) the function \(A_s\) is strictly monotone in
the remainder (consecutive changes have absolute value at least
one). When \(|B-b|<1\), for fixed remainder it is strictly monotone
in the quotient. Thus any atom of \(A_s\) has at most \(O(L/q+q)\)
preimages, and \(\max_s \Pr(s)\le1/L\) gives
\(H(A_s)\ge\frac12\log L-O(1)\). Since
\(H(A_s)\le H(A_s+N_s)+H(N_s)\) and
\(H(A_s+N_s\mid s)\le H(N_s)\le O(\log J)\), (12) follows.
This contradicts any universal bounded corrected-information claim
for approximate carry KL with just one real slope. The example has
an efficient extra exact floor coordinate \(\lfloor s/q\rfloor\);
a real slanted convex strip in the integer coordinates \((s,\lfloor
s/q\rfloor)\) then has only \(O(L)\) lattice points. The example does
not rule out a bounded-rank lift that discovers such extra true
directions, or a cubic-specific argument.
