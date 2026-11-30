# Two polarized endpoint marks, a sparse squareclass pencil, and its limit

**Unconditional bounded-rank class estimates and a genuine two-prime
refinement, not an upper for the residual.** In the notation of the
[combined mark theorem](combined-mark-quadratic-class-bound.md) let
\(h,d,k\in\mathbb Z\), \(d\ne0\), all of polynomial height in \(M\);
\(t^2=-3k,\ K=\mathbb Q(t)\), including \(t=0\) or \(t\in\mathbb Q\).
Write \(V=h^3+4kh-4d,\ N=-hV/3,\ {\cal T}=NW\) and
\[
 F_\pm=h(h\pm t)^2-d,\qquad U_\pm=-3hF_\pm,\qquad W=F_+F_- .
\]
All squareclass statements below exclude zero and use **absolute**
classes in \(K^\times/K^{\times2}\), not just rational norm classes.

## 1. Each individual polarized mark has uniformly thin fibres

Any prescribed class of \(U_+\), or of \(U_-\), occurs for at most
\(O_\eta(M^\eta)\) integer \(h\) (constants also depend on fixed height
exponents). Indeed use one actually realized representative \(\lambda\)
of that class. At a rational prime \(l\nmid 3dD_K\) dividing \(h\) to
odd order, every prime above it is unramified and sees \(F_\pm=-d\)
as a unit. Consequently the valuation of \(U_\pm\) there is odd, hence
\(l\mid N_{K/\mathbb Q}(\lambda)\). There are divisor-many choices for
the signed rational squarefree part \(\mu\) of \(h\), since
\(|D_K|\ll1+|k|\) and \(\lambda\) and its conjugates have polynomial size
(take \(D_K=1\) for \(\mathbb Q\)). For each choice \(h=\mu u^2\) the
\(K\)-squareclass of \(F_\pm\) is now specified. Choose a realized
representative \(\lambda_F\), so that \(F_\pm=\lambda_F\gamma^2\).
The fixed nonzero inhomogeneous equation
\[
            \mu[u(h\pm t)]^2-\lambda_F\gamma^2=d
\]
has divisor-many possible \(u(h\pm t)\) by the
[degree-at-most-four ideal divisor and unit argument](combined-mark-quadratic-class-bound.md#2-a-quadratic-splitting-field-with-uniform-squareclass-count)
with denominator cleared by \(|N_{K/\mathbb Q}\lambda_F|\); the cubic
then has at most three \(u\)'s. This particular single-polarization bound
does not even require the quadratic genus-theory step.

These marks are not unrelated to the virtual centre:
\[
 V-4F_\pm=-h(3h\pm4t)^2/3,\quad
 9N-4U_\pm=h^2(3h\pm4t)^2,\quad U_+U_-=(3h)^2W .
\]
At a genuine upper/lower chord \(x,y\) on its own marked axis with
\(h=x-y,\ d=f(x)-f(y)\) in the residue field, \(f(X)=X^3+kX\),
one has the more specific identities
\[
             U_\pm=h^2(3x\pm2t)(3y\mp2t).
\]
All these formulas follow by expansion. The last congruence uses
the actual two endpoints: at \(q\) they are \(y',y\) of the bottom
chord, and at \(s\) they are \(x,x'\) of the top chord.

Thus \(U_+\) and \(U_-\) have constant, equal quadratic signs throughout
each retained rich colour if one refines the positive root-set partition
by the individual signs of \(3z\pm2t\) at each prime ideal over \(q,s\).
There are at most four places and two signs per place, a constant partition.
Exclude the bad fixed scale, \(2,3\) and the discriminant primes; for
\(k=0\) there are no quadratic-field bad primes. The vanishing endpoint
factors are removed by exactly the earlier deletion of \(3z^2+4k=0\)
modulo each base prime. The actual per-label positive lower then applies.
At a split prime the two places give the same sign, the product of the
two monochromatic endpoint signs with their roles exchanged by conjugation.
At an inert prime the two endpoint factors at each input are Frobenius
conjugate, so their quadratic characters in the quadratic residue
field agree and \(U_\pm\) is **itself** a square at that place. When
\(K=\mathbb Q\) and \(t\ne0\) the local signs of \(U_+,U_-\) still agree,
but are not proved positive. For \(t=0\) they are positive after the
single-root sign partition. These assertions compare real marked axes;
they do not require varying quadratic fields to have many unconditionally
available inert primes in a given small dyadic band.

## 2. Joint sparsity of an arbitrary fixed-dimensional class pencil

For distinct nonzero fixed integers \(c_j\), use
\[
          F_j=h(h+t)^2-c_jd,\qquad U_j=-3hF_j .
\]
For every nonempty subset \(S\) of a fixed collection and every
prescribed \(K\)-class of \(\prod_{j\in S}U_j\), the number of such
integer \(h\) is \(O_{S,\eta}(M^\eta)\). In particular this is an
estimate for **all nontrivial combinations**, not just for the individual
coordinates. Here and below only fixed finitely many rows enter a product.

Indeed \(F_i-F_j=(c_j-c_i)d\) and any common ideal factor of \(h,F_j\)
lies above a divisor of \(c_jd\). Use an actual polynomial-height
representative for the prescribed product class. Away from its norm,
ramification, \(3d\), the constants \(c_i,c_i-c_j\), each \(F_j\)
thus has even valuation. The number of realized absolute squareclasses
for each \(F_j\) is \(M^{o(1)}\), by the ideal-parity, quadratic genus
bound and units-mod-squares argument of the combined-mark theorem.
If \(|S|\) is odd, the same unramified argument as §1 also pins the
rational squarefree part of \(h\) to a divisor-size menu. With one
supplied class \(F_j\), §1 works with nonzero right side \(c_jd\).

If \(|S|\) is even there are distinct indices \(i,j\). After choosing
the two realized representatives \(\lambda_i,\lambda_j\),
\[
     \lambda_i\gamma_i^2-\lambda_j\gamma_j^2=(c_j-c_i)d\ne0.
\]
This is the same uniform binary norm argument: clear both denominators
by the product of the absolute norms of the two representatives, and
factor using \(\sqrt{\lambda_i\lambda_j}\) in an extension of \(K\)
of degree at most two. Explicitly for the clearing integer \(C\)
the pair \(C\lambda_i\gamma_i\pm C\sqrt{\lambda_i\lambda_j}\,\gamma_j\)
has product \(C^2\lambda_i(c_j-c_i)d\), a nonzero algebraic integer
of polynomial **absolute norm**. Its principal ideal has at most
\(M^{o(1)}\) ideal divisors by taking that absolute norm; the earlier
uniform unit packing still applies. Each factorization fixes
\(F_i(h)\), and then a monic cubic fixes \(h\) up to three choices.

**The old genuinely split \({\cal T}\) can be included in a fully
independent pencil.** For any requested finite rank, one can take its
\(c_j\)'s from a predetermined bounded integer menu avoiding \(0,1,4\)
so that *every* nonempty product from
\(\{{\cal T},U_1,\ldots,U_m\}\) has divisor-size class fibres in \(K\).
In this assertion \(U_j\) means the indexed chosen \(c_j\), **not**
necessarily the \(U_+\) of §1, which corresponds to \(c=1\).
For each fixed \(d,k\) discard \(c\)'s for which \(F_c\) has
an algebraic root in common with \(V,F_+,F_-\). Each of these
three fixed cubics has at most three roots and a root determines the
only possible \(c=h(h+t)^2/d\); at most nine values are lost.
The nonzero resulting \(K\)-resultants have polynomial absolute norm,
so their prime divisors can be appended to all exceptional masks.
The separate \({\cal T}\) class in \(K\) has at most two possible
rational class lifts since the kernel of
\(\mathbb Q^\times/\mathbb Q^{\times2}\to K^\times/K^{\times2}\)
has size at most two.

Here is the check for \({\cal T}\prod_{j\in S}U_j\), \(S\ne\varnothing\).
At \(t\ne0,\ 27d^2+16k^3\ne0\) the numerator of \({\cal T}\) is
\(-h V F_+F_-\). The factor \(F_+=F_{c=1}\) is coprime over \(K[h]\)
to \(h,F_-\) (difference \(4th^2\)) and to \(V\) (by
\(\operatorname{Res}(V,W)\ne0\)). Thus \(F_+\) and any \(F_j\)
have only divisor-many possible squareclasses by the same separated
parity argument, and their difference is the nonzero constant
\((c_j-1)d\). Use the even-case binary proof without any condition on
the parity of \(S\). In the singular case choose the orientation
\(k=-3r^2,d=4r^3,t=3r\); then the previous
[singular factorization](combined-mark-quadratic-class-bound.md#3-singular-fibres-and-pure-cubes)
gives \([{\cal T}]=[-3hF_{c=1}]\) in \(K=\mathbb Q\). At \(k=0\),
\([{\cal T}]=[-3hF_{c=4}]\). In these cases apply the pencil estimate
with that extra special \(c\).

**Do not freely adjoin both endpoint polarizations to the pencil.**
For example \([{\cal T}U_+]=[V F_-]\). For pure cubes the two factors
\(h^3-4d\) and \(h^3-d\) differ by \(3d\), so this missing mixed class
*is* divisor-thin; the two natural local marks \({\cal T},U_+\) already
generate two fully sparse, actually split directions. In contrast at
\(k=-3r^2,d=4r^3,t=3r\ne0\),
\[
                V F_-=(h-4r)^2(h+2r)^2(h-r)^2 .
\]
The mixed class is identically trivial for all but finitely many integer
\(h\); its unconditional uniform thinness is **false**, irrespective of
the number of these \(h\)'s represented by a true bank. Off this
degeneracy, the equation \(VF_-=\lambda Y^2\) generically carries
a nonsingular degree-six model, not a fixed-level binary norm.
The simple square-difference identity in §1 does not resolve it.
Individual \(U_+\) and \({\cal T}\) short relations can nevertheless
be excluded jointly by a union bound: any mixed word with some position
containing only one of these two factors has the same small conditional
probability. A word containing both factors at each participating
position is a different assertion.

## 3. What is truly seen at both marked axes

The raw \(U_j\), \(c_j\ne1\), are not generally endpoint-separated
characters. There are two ways to handle this without assuming it.
At a fixed true colour \(q,s\) and nonzero \(d\bmod qs\), at each of
its at most four prime ideals the function \(F_c(h)\) is *linear*
in \(c\) with unit slope \(-d\); at most one bounded-menu integer
\(c\) can be bad there for a given actual block, once \(q,s\) exceed
the fixed menu width. At most four \(c\)'s are lost per block.
In the rich-colour hierarchy, within each colour take a largest class
of blocks according to the complete vector of zero/nonzero quadratic
signs for the whole finite pool (order conjugate places consistently
and record the split/inert type). Group the colours by their resulting
pattern and choose a largest group by total block weight. These two
constant losses preserve a power-size rich-colour hierarchy:
per-colour and global bad fractions increase by at most constants,
or apply the choice to already extracted uniformly large banks and
reduce their sizes by constants. Distinct \(H\) class estimates should
be used on the underlying rich colour before sampling; any retained
constant-fraction subbank inherits its relative equality-energy bound.
Thus choose the \(c_j\)'s **once for the entire selection**, after
discarding the at most four zero entries of the common pattern and
the at most nine resultant exclusions of §2. The integer pool can be
made sufficiently large beforehand. This argument uses nonnegative
genuine block counts, not a character independence assumption.

Alternatively one can enforce nonvanishing for a whole predetermined
pool even before the original mixed positive lower: at a marked prime
form the graph of distinct residue pairs \((x,y)\) for which
\[
 (x-y)(x-y+t)^2-c(f(x)-f(y))=0
\]
at one of its places. For a fixed nonzero \(c\ne1\), the polynomial in
either endpoint with the other fixed has degree three and leading
coefficient \(\pm(1-c)\), so each row and column has at most three
bad residues after omitting primes dividing \(1-c\). The same holds
for the finite union of this graph and its reverses over the pool and
the places; it has bounded degree and hence a bounded proper colouring.
For \(c=1\) use the endpoint unit deletion of §1. At \(q,s\) partition
the original genuine retained subset by both vertex colours, using the
same constant-cost per-label positive argument as for \({\cal T}\).
Since a genuine open chord has distinct endpoint residues, every
surviving actual block has nonzero marks for the pool at both axes.
It does not follow that a predetermined raw mark has positive sign.

There is, however, an **absolute** split conclusion after a common
bounded change of basis. Take \(m\ge R+4\) selected \(c_j\)'s and the
common nonzero sign pattern above. The matrix of their Legendre signs
in additive \(\mathbb F_2\) notation has at most four rows, one per
place. Choose \(R\) linearly independent binary vectors in its kernel.
The corresponding fixed products of the \(U_j\) are **unit squares at
every place above both true marked primes** of every retained block.
This does not assert that each raw \(U_j\) is split. Every nonzero
product of these \(R\) new directions, with or without the old
\({\cal T}\), still has fibre \(M^{o(1)}\) by §2. In a rich colour
where \(\sum_h B_h^2/K_c^2\) is power-small, each prescribed value of
any such product thus has power-small probability by Cauchy. Conditioning
on all other independent sampled positions, a proposed mixed relation
whose coefficient vector at at least one position is nonzero can be
charged to this bound. A union bound over fixed arity, the finite
coefficient patterns, and sufficiently small polynomial sample sizes
gives no such nontrivial relation in the selected hierarchy. This
includes multiple marks at the *same* vertex. Auxiliary old exclusions
retain their earlier union bounds from the unconditioned true banks;
no conditioning on previously successful random outcomes is required.

Consequently an arbitrary **fixed** number of short-relation-independent
classes per vertex can all split at the actual two marked axes under
the excessive-moment hypothesis. Their number and the predicate/pool
constants cannot grow freely with \(n\). Conversely, the finite-pattern
and kernel argument shows precisely why mere simultaneous splitting of
any fixed number of chosen marks, without an additional cross-colour
arithmetic constraint, is not a generic sparse counting contradiction.

## 4. The two canonical polarizations also transport between *different* colours

Unlike the arbitrary pencil shifts, the special \(U_\pm\) of §1
are affine branch values of the *same* rational score invariant \(J\)
from the [shared-chord note](shared-virtual-chord-moduli.md). Put
\[
  \theta=t/3,\quad \kappa=f(\theta)=-2\theta^3,\quad
  p_h=(h^3+kh-d)/(3h),\quad
  B_h=(p_h+\theta^2)^2-\theta^2h^2\in\mathbb Q .
\]
Here \(\kappa^2=-4k^3/27\). Over an algebraic closure choose
\(z+w=h,\ zw=p_h\), so \(f(z)+f(w)=d,\ f(z)f(w)=J(h)\).
The *exact identities* are
\[
 \begin{aligned}
 U_+(h)(p_h-\theta h+\theta^2)^2
        &=-9h^2[J(h)-\kappa d+\kappa^2],\\
 U_-(h)(p_h+\theta h+\theta^2)^2
        &=-9h^2[J(h)+\kappa d+\kappa^2],\\
 W(h) B_h^2&=9h^2[(J(h)+\kappa^2)^2-\kappa^2d^2].
 \end{aligned}
\]
Indeed \(f(Z)-\kappa=(Z-\theta)^2(Z+2\theta)\),
\(p_h-\theta h+\theta^2=(z-\theta)(w-\theta)\), and
\(U_+=-9h^2(z+2\theta)(w+2\theta)\). Replace \(\theta\) by
\(-\theta\) for the other formula. Multiply and use \(U_+U_-=9h^2 W\)
for the rational last line. Together with the earlier identity for
\(d^2-4J\) this gives, wherever the factors are nonzero,
\[
 [{\cal T}]=[(d^2-4J)(J-\kappa d+\kappa^2)(J+\kappa d+\kappa^2)]
                         \quad\hbox{in }\mathbb Q^\times/\mathbb Q^{\times2}.
\]
The three branch values \(A=d^2/4,\ B=\kappa d-\kappa^2,\
C=-\kappa d-\kappa^2\) have differences \(A-B=(d/2-\kappa)^2\) and
\(A-C=(d/2+\kappa)^2\). At \(d=\pm2\kappa\ne0\) branches actually
coincide, consistent with the collapsed mixed class in §2.

At either shared mark \(m_D\) or \(m_L\) of two true blocks, their
rational \(J\)'s are equal. After excluding the norms/numerators of the
nonzero single-vertex denominators and factors above, \(U_+\), \(U_-\)
and \(N\) therefore have simultaneous square **ratios** between the
two blocks at all places above the marked primes. Moreover the ratios
of \(W\) and \({\cal T}\) are squares already in the **base**
\(\mathbb F_\pi\) for each \(\pi\mid m_Dm_L\), even when \(K\) is inert
there; this follows from the rational identity without descending a
generic square root. These are true *cross-colour* private marks, not
only the original per-colour signs at \(q,s\). All extra zero deletions
cost only a bounded number of horizontal values: for instance
\(3h(p_h\mp\theta h+\theta^2)=h^3\mp t h^2-d\);
nonzero \(h,N,W,2h^3+2kh+d\) and the fixed scale are already available
as tags or have boundedly many exact zeros. Where rational denominators
occur simply clear the fixed powers of 3 and \(h\). No corresponding
identity in \(J\) or automatic cross-colour splitting is asserted for
arbitrary \(c_j\ne1\).

[Symbolic identity checks](../experiments/polarized_class_pencil_checks.py) include the signed congruences, two branch values, rational transport, and the singular counterexample.
