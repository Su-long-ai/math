# Low-to-high adaptive prime prefix trees: a genuine cubic cut and its composite limit

This is distinct from a high-to-low archimedean digit-tree bound. A p-adic prefix is read from the **least significant** end, and arbitrary subsequent choices can depend on the complete lower prefix. Products of several **separately controlled** prime-prefix systems are also allowed. A single low-to-high composite-base tree does not suffice.

## 1. A fully adaptive prime-power tree

Let \(P\in\mathbb Z[X]\) be a fixed cubic, \(M\ge1\), \(0<\gamma\le1\), and let \(p>3\) not divide its leading coefficient or, when nonzero, \(\operatorname{disc}(P')\). Set \(D=p^k\), and take a set \(\mathcal S\) of integer scores with the following property, after subtracting any one fixed integer translation: at every occupied prefix modulo \(D^j\), the number of admissible next digits extending it modulo \(D^{j+1}\) is at most \(D^\gamma\). The legal digits may depend arbitrarily on **all** prior lower digits and need not be intervals. Only the depth actually used below is required. Then
\[
   \#\{1\le x\le M:P(x)\in\mathcal S\}
                  \ll_{P,\gamma}D^{2\gamma}M^\gamma .         \tag{1}
\]
For \(\gamma=0\) at full depth there is only one score, and at finite depth the corresponding root-class conclusion still applies.

Indeed if a score is pinned to a residue modulo \(p^u\) and is to be read modulo \(p^s\), \(s\ge u\), its lower \(\lfloor u/k\rfloor\) complete digits are fixed. At most \(D^{\gamma(\lceil s/k\rceil-\lfloor u/k\rfloor)}\) leaves can extend this prefix, even though each tree node has different allowed children. This is at most \(p^{\gamma(s-u+2k-2)}\) for integer \(s,u\). One can thus use the exact same local calculations as for a fixed digit box:

* Put \(m=\min\{j:p^j>M\}\). For the primitive-derivative roots, use \(s=m,u=0\): each allowed score has at most three Hensel lift classes of root pitch \(p^m\).
* At a simple critical point \(\alpha\in\mathbb Z_p\), restrict to \(r=v_p(x-\alpha)\), \(1\le r<m\). On this exact annulus \(P(x)\equiv P(\alpha)\bmod p^{2r}\). The normalized equation in \(y=(x-\alpha)/p^r\) has quadratic reduction and unit derivative on the unit locus, so fixed score mod \(p^{m+r}\) has at most two classes for \(x\) modulo \(p^m\). Use \(u=2r,s=m+r\).
* At the double critical point the cubic is an affine cube over \(\mathbb Z_p\). On the \(r\)-annulus use \(u=3r,s=m+2r\); the reduced equation in \(y\) is cubic on units with derivative a unit, giving at most three classes again.
* Roots of depth \(r\ge m\) occupy at most two critical classes of pitch \(p^m\).

Thus \(s-u=m-r\) in each nondeep case and there are at most \(O(D^{2\gamma}M^\gamma p^{-\gamma r})\) actual roots on each annulus. The sum converges uniformly. No coordinate-wise independence of the digits is used.

## 2. Joint CRT version with controlled mixed prefixes

Take a finite set \(\mathcal P\) of the same good primes, and integers \(m_p\ge1\) with \(Q=\prod_p p^{m_p}>M\) of polynomial height in \(M\). This time only finite local prefix depths, up to \(3m_p\), are needed. Let \(0\le\gamma_p\le1\) and \(C\ge1\). Assume the following **mixed-prefix extension bound** for the allowed score set: among the score residues modulo \(\prod_p p^{s_p}\), the number reducing to any one prescribed mixed class modulo \(\prod_p p^{u_p}\) is at most
\[
                     C\prod_p p^{\gamma_p(s_p-u_p)}          \tag{2}
\]
whenever \(0\le u_p\le s_p\le 3m_p\). A zero local precision means that prime is not yet revealed. One may restrict (2) to the corresponding primitive, simple-critical, double-critical and deep configurations used in the proof.

This hypothesis allows arbitrary coupled adaptive choices: for example (2) follows if each next base-\(p\) digit, at any expose order of coordinate prefixes, has at most \(p^{\gamma_p}\) possible successors after conditioning on **all** already-known coordinate prefixes. A finite-depth version can distribute information across several primes without giving enough depth at any one prime to determine \(x\). Given (2), for every \(\epsilon>0\),
\[
         \#\{1\le x\le M:P(x)\in\mathcal S\}
            \ll_{P,\epsilon} C Q^\epsilon\prod_p p^{\gamma_p m_p}. \tag{3}
\]
If only \(p^{k_p}\)-digit packet branching is supplied under arbitrary mixed-prefix exposure, round the lower prefix down and upper prefix up; multiply the right side by \(\prod_p p^{2\gamma_p k_p}\).

For the proof, classify the actual root locally for every \(p\) as ordinary, on a simple or double critical annulus of depth \(r_p<m_p\), or in a deep critical class. The constructions in §1 with \(m=m_p\) supply a pinned score modulo \(p^{u_p}\), a fine precision \(s_p\), and at most three \(x\bmod p^{m_p}\) per score; they satisfy \(s_p-u_p=m_p-r_p\). Ordinary roots use \(r_p=0,u_p=0,s_p=m_p\). For deep classes set \(r_p=m_p\) and \(u_p=s_p=0\): one has already fixed a root class modulo \(p^{m_p}\), so no score condition is necessary. Summing all choices of critical points (at most two per prime), (2) and CRT give at most
\[
 C\,3^{|\mathcal P|}\prod_p p^{\gamma_p m_p}
          \prod_p\left(1+2\sum_{r=1}^{m_p}p^{-\gamma_p r}\right)
\]
actual real roots, because each root class has pitch \(Q>M\) and contains at most one. The extra product is \(O_\epsilon(Q^\epsilon)\), even if some \(\gamma_p=0\), by
\(\prod_p(1+2m_p)\le 2^{|\mathcal P|}\tau(Q)\) and the ordinary divisor estimates. This proves (3).

## 3. A genuine cubic counterexample to a single composite low-to-high tree

One cannot replace (2) by sparse branching always in the fixed order of digits of an arbitrary composite base. For a concrete example take \(p=31,\ q=5,\ D=pq=155,\ P(x)=x^3\). Let \(r\to\infty\), \(M=p^{2r}\), and
\[
    A=\{p^r y:1\le y\le p^r,\ q\nmid y\},\qquad \mathcal S=P(A).
\]
Then \(n=|A|\asymp\sqrt M\). The entire true score set \(\mathcal S\) occupies a low-to-high base-\(D\) tree with at most \(q=5<D^{1/3}\) children at every node:

* For depth \(j<3r\), all actual scores are divisible by \(p^{j+1}\). After a base-\(D\) prefix \(b\bmod D^j\) is fixed, the next digit \(h\in[0,D-1]\) must satisfy \(b+D^j h\equiv0\bmod p^{j+1}\). Since \(D^j/p^j=q^j\) is a unit mod \(p\), this determines one residue for \(h\bmod p\), allowing at most \(q\) actual children. The required residue may depend on the lower prefix.
* At depth \(3r\), the same prefix determines \(x^3\bmod q^{3r}\), hence \(y^3\bmod q^{3r}\) because \(p\) is a \(q\)-unit. The cube map on \((\mathbb Z/5^{3r}\mathbb Z)^\times\) is bijective, as the group order \(4\cdot5^{3r-1}\) is coprime to \(3\). With \(y\le p^r<q^{3r}\), the actual \(y\) is uniquely determined. Thus every higher branch has at most one child.

This is a genuine integer-root counterexample to extending (1) to unrestricted joint low-to-high composite-digit trees: the purported \(M^{1/3+o(1)}\) count would be false. It does not refute high-to-low digit bounds, the genuinely mixed assumption (2), or the eighth-moment target; the set \(A\) itself is a simple scaled input. Its precise obstruction is that the \(p\)-coordinate is frozen to depth \(3r\), while the \(q\)-coordinate completely identifies the root before the \(p\)-coordinate starts revealing information. A single composite digit order hides this imbalance.

The prime adaptive bound and its mixed version supply real arithmetic discrimination against sparse digit carriers, not a forcing theorem that true high-fold support must be carried by such a tree.
