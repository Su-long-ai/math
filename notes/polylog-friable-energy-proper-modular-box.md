# A proper two-dimensional modular box excludes a full smooth chart

**Proved local arithmetic estimate, not the global energy bound.**
Take \(A\subset(X/2,X]\) of actual \(y=(\log X)^{3/2}\)-smooth
integers, \(p=X^{1/3+o(1)}\) an ordinary prime, \(q=p^2\).
For any proper balanced box
\[
 C=\{b+a i+c j\bmod q:0\le i<R,\ 0\le j<S\},
 \qquad R,S\asymp\sqrt p ,
\]
proper meaning that distinct lattice indices give distinct residue
values in that displayed box, we have
\[
             |A\bmod q\ \cap C|\ \le p^{32/33+o(1)}.
\]
The proof counts the original values \(n\in A\) meeting the
box, including repeated residue representatives if any. In
particular an actual \(p^{1+o(1)}\)-sized stock is not almost
contained in such a box. No energy-to-box inverse theorem at
\(p^{9/4}\) is asserted.

## 1. Lattice trace and plane normals

Partition the chart into a bounded number of proper subboxes
with \(R,S\asymp\sqrt p\) and \(2 R S<p\). If \(p\mid a,c\),
the whole chart lies in one ordinary residue modulo \(p\);
the true arbitrary-progression smooth cap pays this at
\(X^{o(1)}(X/p)^{1/3}=p^{2/3+o(1)}\).
In all other cases factor each actual \(n\) as \(d v\), choosing
an actual smooth \(d\in[X/p,y X/p]\), so \(v\le p\).
The number of choices of \(d\) is \(p^{2/3+o(1)}\), and \(d\)
is a unit modulo \(p\). For a fixed \(d\) the trace is
\[
       a i+c j-dv\equiv-b\pmod {p^2}.
\]
Its affine lattice has determinant \(p^2\). A full-dimensional
trace has \(O(1)\) points: triangulate the box's convex hull
with all the trace points as vertices, and use that each
nondegenerate lattice tetrahedron has volume at least
\(p^2/6\). A one-dimensional trace has at most
\(p^{1/6+o(1)}\) smooth cofactor points. Indeed its shortest
direction has a nonzero \(i\) or \(j\) displacement (a
vertical difference of magnitude at most \(p\) is impossible
in the lattice), so a line of proper chart points has
\(O(\sqrt p)\) consecutive steps. Its \(v\)-step is nonzero
by chart properness; apply the genuine smooth AP cap.

In a two-dimensional trace the projection of its direction
plane to \((i,j)\) has rank two. Otherwise combine two
independent difference vectors along the primitive projected
direction to get a nonzero vertical vector of length
\(O(p^{3/2})<p^2\) in the lattice, impossible. Their projected
minor \(C_0\) has \(0<|C_0|<p\) by the subbox choice. The
cross product divided by its coordinate gcd is the primitive
integer normal \((A_0,B_0,C_1)\), with \(C_1\) a unit modulo
\(p\). The unit projected minor proves that this primitive
normal is proportional by a unit to \((a,c,-d)\) modulo
\(p^2\). In particular \((A_0,B_0)\) is not identically zero
modulo \(p\); a fixed normal therefore determines \(d\)
modulo \(p^2\), and there are only \(p^{o(1)}\) possible
lifts to the true interval for \(d\).

## 2. Large and small normal bounds

Set \(\ell=\max(|A_0|R,|B_0|S,|C_1|p)\) and \(\eta=1/22\).
If \(\ell\ge p^{3/2+\eta}\), scale the three coordinates by
\(R,S,p\). The normalized covolume of the primitive plane
lattice is comparable to \(\ell/(R S p)\). This follows by
transforming the primitive cross product under this diagonal
scaling; the actual trace sublattice can only have larger
covolume. Standard rank-two lattice basis counting in a
bounded box gives \(O(M_2)\) lines of at most \(O(M_1)\)
entries, with \(M_1\ge M_2\) and \(M_1M_2\ll p^2/\ell\).
One can take a shortest primitive lattice direction for these
lines and the successive-minima transverse spacing; when
there are not two short independent difference vectors the
preceding line/constant estimates apply. A line contributing
two trace points has nonzero \(v\)-step by properness. Thus
the actual smooth count is at most
\(p^{o(1)}M_2 M_1^{1/3}\le p^{o(1)}(p^2/\ell)^{2/3}\).
Summing over \(d\) gives \(p^{1-2\eta/3+o(1)}\).

If \(\ell<p^{3/2+\eta}\), the candidate pair \((A_0,B_0)\)
has norm \(O(p^{1+\eta})\), belongs to the homogeneous
lattice \(c A_0-a B_0\equiv0\bmod p^2\) of determinant
\(p^2\), and \(|C_1|\le p^{1/2+\eta}\). If this bounded
two-coordinate lattice contains two independent vectors,
its successive minima product gives \(O(p^{2\eta})\)
candidate pairs. The number of \(d\)'s is at most
\(p^{1/2+3\eta+o(1)}\). The bound \(\Psi(p,y)=p^{1/3+o(1)}\)
on the actual \(v\)'s now pays \(p^{5/6+3\eta+o(1)}\).

Otherwise all such normal pairs lie on a fixed primitive
direction \((A_*,B_*)\), of maximum coordinate \(V_*\).
Since a relevant normal pair is a unit multiple modulo \(p\)
of \((a,c)\) in both coordinates, the integer multiplier
\(k\) in \((A_0,B_0)=k(A_*,B_*)\) is a unit modulo \(p\)
and the primitive direction still satisfies the congruence.
It follows that the chart cannot have both direction
coordinates smaller than a fixed multiple of \(\sqrt p\):
the displacement \((B_*,-A_*)\) would otherwise break
properness. Also \(\gcd(k,C_1)=1\), by primitivity of the
three-coordinate normal. In the exact affine plane
\(k(A_* i+B_*j)+C_1 v=e_0\), the actual \(v\)'s are in one
progression of step \(|k|\), of length at most
\[
  O\left(1+\min\left(p/|k|,\ V_*\sqrt p/|C_1|\right)\right).
\]
For length at least \(J\) (apart from bounded lengths),
there are at most \(O(p^{1+\eta}/V_*)\) choices of \(k\)
and \(O(V_*\sqrt p/J)\) choices of \(C_1\). Therefore the
number of actual \(d\)'s is at most
\(p^{o(1)}\min(p^{2/3},p^{3/2+\eta}/J)\).
Sum dyadic \(J\) after the smooth progression cap
\(J^{1/3}p^{o(1)}\); this is
\(p^{17/18+\eta/3+o(1)}\).
Finally \(1-2\eta/3=5/6+3\eta=32/33\) at \(\eta=1/22\).

A generic inverse theorem at the required normalized
energy would lose a polynomial factor in the energy
defect \(E/N^3\), and does not identify one such balanced
box. Unrestricted digital stocks can have high energy
without a large intersection with particular rank-two
boxes. The estimate supplies local shape exclusion on
genuine smooth data; connecting that exclusion to the
lower bound carried by the original weak modes remains
necessary.
